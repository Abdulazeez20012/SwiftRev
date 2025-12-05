import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum WalletTransactionType {
  TOPUP = 'topup',
  DEDUCTION = 'deduction',
  REFUND = 'refund',
}

@Schema({ _id: false })
export class WalletHistory {
  @Prop({ enum: WalletTransactionType, required: true })
  type: WalletTransactionType;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  balanceBefore: number;

  @Prop({ required: true })
  balanceAfter: number;

  @Prop()
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'Transaction' })
  transactionRef: Types.ObjectId;

  @Prop({ default: Date.now })
  timestamp: Date;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;
}

@Schema({ timestamps: true })
export class Wallet extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Patient', required: true, unique: true })
  patient: Types.ObjectId;

  @Prop({ required: true, default: 0 })
  balance: number;

  @Prop({ default: 100 })
  lowBalanceThreshold: number;

  @Prop({ default: false })
  lowBalanceAlertSent: boolean;

  @Prop({ type: [WalletHistory], default: [] })
  history: WalletHistory[];

  @Prop({ default: true })
  isActive: boolean;
}

export const WalletSchema = SchemaFactory.createForClass(Wallet);

WalletSchema.index({ patient: 1 }, { unique: true });
WalletSchema.index({ balance: 1 });
