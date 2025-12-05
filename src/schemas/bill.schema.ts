import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum BillStatus {
  PENDING = 'pending',
  PARTIAL = 'partial',
  PAID = 'paid',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Bill extends Document {
  @Prop({ required: true, unique: true })
  billNumber: string;

  @Prop({ type: Types.ObjectId, ref: 'Patient', required: true })
  patient: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Agent' })
  agent: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({ default: 0 })
  paidAmount: number;

  @Prop()
  department: string;

  @Prop()
  serviceDescription: string;

  @Prop({ enum: BillStatus, default: BillStatus.PENDING })
  status: BillStatus;

  @Prop()
  dueDate: Date;

  @Prop()
  paidDate: Date;

  @Prop()
  invoiceNumber: string;

  @Prop()
  notes: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  updatedBy: Types.ObjectId;
}

export const BillSchema = SchemaFactory.createForClass(Bill);

BillSchema.index({ billNumber: 1 }, { unique: true });
BillSchema.index({ patient: 1 });
BillSchema.index({ agent: 1 });
BillSchema.index({ status: 1 });
BillSchema.index({ dueDate: 1 });
BillSchema.index({ invoiceNumber: 1 });
