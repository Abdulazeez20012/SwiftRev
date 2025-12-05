import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ _id: false })
export class PerformanceStats {
  @Prop({ default: 0 })
  totalCollections: number;

  @Prop({ default: 0 })
  numberOfTransactions: number;

  @Prop({ default: 0 })
  successfulTransactions: number;

  @Prop({ default: 0 })
  failedTransactions: number;

  @Prop()
  lastUpdated: Date;
}

@Schema({ _id: false })
export class AssignmentHistory {
  @Prop({ type: Types.ObjectId, ref: 'Patient' })
  patientId: Types.ObjectId;

  @Prop()
  assignedDate: Date;

  @Prop()
  unassignedDate: Date;

  @Prop()
  reason: string;
}

@Schema({ timestamps: true })
export class Agent extends Document {
  @Prop({ required: true })
  agentId: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop()
  email: string;

  @Prop()
  phone: string;

  @Prop()
  department: string;

  @Prop({ type: PerformanceStats, default: {} })
  performanceStats: PerformanceStats;

  @Prop({ type: [AssignmentHistory], default: [] })
  assignmentHistory: AssignmentHistory[];

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;
}

export const AgentSchema = SchemaFactory.createForClass(Agent);

AgentSchema.index({ agentId: 1 }, { unique: true });
AgentSchema.index({ userId: 1 });
AgentSchema.index({ 'performanceStats.totalCollections': -1 });
