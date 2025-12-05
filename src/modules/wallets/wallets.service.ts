import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Wallet, WalletTransactionType } from '../../schemas/wallet.schema';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class WalletsService {
  constructor(
    @InjectModel(Wallet.name) private walletModel: Model<Wallet>,
    private notificationsService: NotificationsService,
  ) {}

  async create(createWalletDto: CreateWalletDto): Promise<Wallet> {
    const wallet = new this.walletModel(createWalletDto);
    return wallet.save();
  }

  async findByPatient(patientId: string): Promise<Wallet> {
    const wallet = await this.walletModel
      .findOne({ patient: patientId })
      .populate('patient', 'name phone patientId')
      .exec();

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return wallet;
  }

  async topUp(
    patientId: string,
    amount: number,
    transactionRef: string,
    description: string = 'Top-up',
  ): Promise<Wallet> {
    const wallet = await this.findByPatient(patientId);

    const balanceBefore = wallet.balance;
    const balanceAfter = balanceBefore + amount;

    wallet.balance = balanceAfter;
    wallet.history.push({
      type: WalletTransactionType.TOPUP,
      amount,
      balanceBefore,
      balanceAfter,
      description,
      transactionRef: transactionRef as any,
      timestamp: new Date(),
      createdBy: null,
    });

    // Reset low balance alert if balance is now above threshold
    if (balanceAfter >= wallet.lowBalanceThreshold) {
      wallet.lowBalanceAlertSent = false;
    }

    return wallet.save();
  }

  async deductBalance(patientId: string, amount: number, transactionRef: string): Promise<Wallet> {
    const wallet = await this.findByPatient(patientId);

    if (wallet.balance < amount) {
      throw new BadRequestException('Insufficient wallet balance');
    }

    const balanceBefore = wallet.balance;
    const balanceAfter = balanceBefore - amount;

    wallet.balance = balanceAfter;
    wallet.history.push({
      type: WalletTransactionType.DEDUCTION,
      amount,
      balanceBefore,
      balanceAfter,
      description: 'Payment deduction',
      transactionRef: transactionRef as any,
      timestamp: new Date(),
      createdBy: null,
    });

    // Check for low balance
    if (balanceAfter < wallet.lowBalanceThreshold && !wallet.lowBalanceAlertSent) {
      await this.notificationsService.createLowBalanceNotification(
        wallet.patient.toString(),
        balanceAfter,
      );
      wallet.lowBalanceAlertSent = true;
    }

    return wallet.save();
  }

  async getHistory(patientId: string) {
    const wallet = await this.findByPatient(patientId);
    return wallet.history.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async getLowBalanceWallets(): Promise<Wallet[]> {
    return this.walletModel
      .find({
        $expr: { $lt: ['$balance', '$lowBalanceThreshold'] },
        isActive: true,
      })
      .populate('patient', 'name phone')
      .exec();
  }
}
