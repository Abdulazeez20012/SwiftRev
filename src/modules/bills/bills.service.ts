import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Bill, BillStatus } from '../../schemas/bill.schema';
import { CreateBillDto } from './dto/create-bill.dto';
import { UpdateBillDto } from './dto/update-bill.dto';
import { SearchBillDto } from './dto/search-bill.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IdGenerator } from '../../common/utils/id-generator.util';

@Injectable()
export class BillsService {
  constructor(@InjectModel(Bill.name) private billModel: Model<Bill>) {}

  async create(createBillDto: CreateBillDto, userId: string): Promise<Bill> {
    const billNumber = IdGenerator.generateBillNumber();
    const invoiceNumber = IdGenerator.generateInvoiceNumber();

    const bill = new this.billModel({
      ...createBillDto,
      billNumber,
      invoiceNumber,
      createdBy: userId,
      status: BillStatus.PENDING,
      paidAmount: 0,
    });

    return bill.save();
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.billModel
        .find()
        .populate('patient', 'name phone patientId')
        .populate('agent', 'name agentId')
        .populate('createdBy', 'name email')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.billModel.countDocuments(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Bill> {
    const bill = await this.billModel
      .findById(id)
      .populate('patient', 'name phone patientId')
      .populate('agent', 'name agentId')
      .populate('createdBy', 'name email')
      .exec();

    if (!bill) {
      throw new NotFoundException('Bill not found');
    }

    return bill;
  }

  async search(searchDto: SearchBillDto, paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (searchDto.billNumber) {
      query.billNumber = { $regex: searchDto.billNumber, $options: 'i' };
    }

    if (searchDto.invoiceNumber) {
      query.invoiceNumber = { $regex: searchDto.invoiceNumber, $options: 'i' };
    }

    if (searchDto.status) {
      query.status = searchDto.status;
    }

    const [data, total] = await Promise.all([
      this.billModel
        .find(query)
        .populate('patient', 'name phone patientId')
        .populate('agent', 'name agentId')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.billModel.countDocuments(query),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getOverdueBills(): Promise<Bill[]> {
    const today = new Date();
    return this.billModel
      .find({
        dueDate: { $lt: today },
        status: { $in: [BillStatus.PENDING, BillStatus.PARTIAL] },
      })
      .populate('patient', 'name phone')
      .exec();
  }

  async updatePayment(billId: string, paidAmount: number): Promise<Bill> {
    const bill = await this.findById(billId);

    const newPaidAmount = bill.paidAmount + paidAmount;
    let status = bill.status;

    if (newPaidAmount >= bill.amount) {
      status = BillStatus.PAID;
    } else if (newPaidAmount > 0) {
      status = BillStatus.PARTIAL;
    }

    return this.billModel
      .findByIdAndUpdate(
        billId,
        {
          paidAmount: newPaidAmount,
          status,
          paidDate: status === BillStatus.PAID ? new Date() : undefined,
        },
        { new: true },
      )
      .exec();
  }

  async update(id: string, updateBillDto: UpdateBillDto, userId: string): Promise<Bill> {
    const bill = await this.billModel
      .findByIdAndUpdate(id, { ...updateBillDto, updatedBy: userId }, { new: true })
      .populate('patient', 'name phone')
      .populate('agent', 'name agentId')
      .exec();

    if (!bill) {
      throw new NotFoundException('Bill not found');
    }

    return bill;
  }

  async remove(id: string): Promise<void> {
    const result = await this.billModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Bill not found');
    }
  }
}
