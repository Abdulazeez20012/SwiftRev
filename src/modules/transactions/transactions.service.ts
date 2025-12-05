import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Transaction,
  TransactionType,
  TransactionStatus,
  SyncStatus,
} from '../../schemas/transaction.schema';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { SearchTransactionDto } from './dto/search-transaction.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IdGenerator } from '../../common/utils/id-generator.util';
import { BillsService } from '../bills/bills.service';
import { WalletsService } from '../wallets/wallets.service';
import { AgentsService } from '../agents/agents.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Transaction.name) private transactionModel: Model<Transaction>,
    private billsService: BillsService,
    private walletsService: WalletsService,
    private agentsService: AgentsService,
    private notificationsService: NotificationsService,
  ) {}

  async create(createTransactionDto: CreateTransactionDto, userId: string): Promise<Transaction> {
    const transactionId = IdGenerator.generateTransactionId();
    const invoiceNumber = IdGenerator.generateInvoiceNumber();

    const transaction = new this.transactionModel({
      ...createTransactionDto,
      transactionId,
      invoiceNumber,
      createdBy: userId,
      status: TransactionStatus.PENDING,
      syncStatus: SyncStatus.PENDING,
    });

    try {
      // Process wallet payment if type is wallet
      if (createTransactionDto.type === TransactionType.WALLET) {
        await this.walletsService.deductBalance(
          createTransactionDto.patient,
          createTransactionDto.amount,
          transaction._id.toString(),
        );
      }

      // Update bill payment
      await this.billsService.updatePayment(createTransactionDto.bill, createTransactionDto.amount);

      // Update agent performance
      if (createTransactionDto.agent) {
        await this.agentsService.updatePerformanceStats(
          createTransactionDto.agent,
          createTransactionDto.amount,
          true,
        );
      }

      transaction.status = TransactionStatus.COMPLETED;
      transaction.syncStatus = SyncStatus.SYNCED;

      await transaction.save();
      return transaction;
    } catch (error) {
      transaction.status = TransactionStatus.FAILED;
      transaction.syncStatus = SyncStatus.FAILED;
      transaction.syncError = error.message;

      await transaction.save();

      // Send notification for failed transaction
      await this.notificationsService.createFailedSyncNotification(
        transaction._id.toString(),
        error.message,
      );

      throw error;
    }
  }

  async refund(transactionId: string, userId: string): Promise<Transaction> {
    const originalTransaction = await this.transactionModel.findById(transactionId).exec();

    if (!originalTransaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (originalTransaction.status !== TransactionStatus.COMPLETED) {
      throw new BadRequestException('Can only refund completed transactions');
    }

    const refundTransactionId = IdGenerator.generateTransactionId();

    const refundTransaction = new this.transactionModel({
      transactionId: refundTransactionId,
      type: TransactionType.REFUND,
      bill: originalTransaction.bill,
      patient: originalTransaction.patient,
      agent: originalTransaction.agent,
      amount: originalTransaction.amount,
      refundedFrom: originalTransaction._id,
      createdBy: userId,
      status: TransactionStatus.COMPLETED,
      syncStatus: SyncStatus.SYNCED,
    });

    // Refund to wallet if original was wallet payment
    if (originalTransaction.type === TransactionType.WALLET) {
      await this.walletsService.topUp(
        originalTransaction.patient.toString(),
        originalTransaction.amount,
        refundTransaction._id.toString(),
        'Refund',
      );
    }

    // Update bill payment (deduct refunded amount)
    await this.billsService.updatePayment(
      originalTransaction.bill.toString(),
      -originalTransaction.amount,
    );

    // Update original transaction
    originalTransaction.status = TransactionStatus.REFUNDED;
    await originalTransaction.save();

    await refundTransaction.save();
    return refundTransaction;
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.transactionModel
        .find()
        .populate('bill', 'billNumber amount')
        .populate('patient', 'name phone patientId')
        .populate('agent', 'name agentId')
        .populate('createdBy', 'name email')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.transactionModel.countDocuments(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async search(searchDto: SearchTransactionDto, paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (searchDto.transactionId) {
      query.transactionId = { $regex: searchDto.transactionId, $options: 'i' };
    }

    if (searchDto.type) {
      query.type = searchDto.type;
    }

    if (searchDto.status) {
      query.status = searchDto.status;
    }

    if (searchDto.payerNumber) {
      query.payerNumber = { $regex: searchDto.payerNumber, $options: 'i' };
    }

    if (searchDto.startDate || searchDto.endDate) {
      query.createdAt = {};
      if (searchDto.startDate) {
        query.createdAt.$gte = new Date(searchDto.startDate);
      }
      if (searchDto.endDate) {
        query.createdAt.$lte = new Date(searchDto.endDate);
      }
    }

    const [data, total] = await Promise.all([
      this.transactionModel
        .find(query)
        .populate('bill', 'billNumber amount')
        .populate('patient', 'name phone')
        .populate('agent', 'name agentId')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.transactionModel.countDocuments(query),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Transaction> {
    const transaction = await this.transactionModel
      .findById(id)
      .populate('bill', 'billNumber amount')
      .populate('patient', 'name phone patientId')
      .populate('agent', 'name agentId')
      .populate('refundedFrom')
      .exec();

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }
}
