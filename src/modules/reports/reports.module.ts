import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { Transaction, TransactionSchema } from '../../schemas/transaction.schema';
import { Bill, BillSchema } from '../../schemas/bill.schema';
import { Agent, AgentSchema } from '../../schemas/agent.schema';
import { Wallet, WalletSchema } from '../../schemas/wallet.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Transaction.name, schema: TransactionSchema },
      { name: Bill.name, schema: BillSchema },
      { name: Agent.name, schema: AgentSchema },
      { name: Wallet.name, schema: WalletSchema },
    ]),
  ],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
