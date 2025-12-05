import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum TransactionType {
  CASH = 'cash',
  WALLET = 'wallet',
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
  REFUND = 'refund',
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum SyncStatus {
  SYNCED = 'synced',
  PENDING = 'pending',
  FAILED = 'failed',
}

@Schema({ timestamps: true })
export class Transaction extends Document {
  @Prop({ required: true, unique: true })
  transactionId: string;

  @Prop({ enum: TransactionType, required: true })
  type: TransactionType;

  @Prop({ type: Types.ObjectId, ref: 'Bill', required: true })
  bill: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Patient', required: true })
  patient: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Agent' })
  agent: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop()
  payerNumber: string;

  @Prop()
  invoiceNumber: string;

  @Prop({ enum: TransactionStatus, default: TransactionStatus.PENDING })
  status: TransactionStatus;

  @Prop({ enum: SyncStatus, default: SyncStatus.PENDING })
  syncStatus: SyncStatus;

  @Prop()
  syncError: string;

  @Prop()
  paymentMethod: string;

  @Prop()
  referenceNumber: string;

  @Prop()
  notes: string;

  @Prop({ type: Types.ObjectId, ref: 'Transaction' })
  refundedFrom: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);

TransactionSchema.index({ transactionId: 1 }, { unique: true });
TransactionSchema.index({ bill: 1 });
TransactionSchema.index({ patient: 1 });
TransactionSchema.index({ agent: 1 });
TransactionSchema.index({ status: 1 });
TransactionSchema.index({ type: 1 });
TransactionSchema.index({ payerNumber: 1 });
TransactionSchema.index({ invoiceNumber: 1 });
TransactionSchema.index({ createdAt: -1 });
