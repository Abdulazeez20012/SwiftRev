import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ _id: false })
export class Demographics {
  @Prop()
  dateOfBirth: Date;

  @Prop()
  gender: string;

  @Prop()
  address: string;

  @Prop()
  city: string;

  @Prop()
  state: string;

  @Prop()
  zipCode: string;

  @Prop()
  emergencyContact: string;

  @Prop()
  emergencyPhone: string;
}

@Schema({ timestamps: true })
export class Patient extends Document {
  @Prop({ required: true })
  patientId: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  phone: string;

  @Prop()
  email: string;

  @Prop({ type: Demographics })
  demographics: Demographics;

  @Prop({ type: Types.ObjectId, ref: 'Wallet' })
  wallet: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  updatedBy: Types.ObjectId;

  @Prop({ default: true })
  isActive: boolean;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);

PatientSchema.index({ patientId: 1 }, { unique: true });
PatientSchema.index({ name: 1 });
PatientSchema.index({ phone: 1 });
PatientSchema.index({ email: 1 });
