import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction, TransactionStatus, TransactionType } from '../../schemas/transaction.schema';
import { Bill } from '../../schemas/bill.schema';
import { Agent } from '../../schemas/agent.schema';
import { Wallet } from '../../schemas/wallet.schema';
import { DateRangeDto } from '../../common/dto/date-range.dto';
import { Parser } from 'json2csv';
import * as xl from 'excel4node';

@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(Transaction.name) private transactionModel: Model<Transaction>,
    @InjectModel(Bill.name) private billModel: Model<Bill>,
    @InjectModel(Agent.name) private agentModel: Model<Agent>,
    @InjectModel(Wallet.name) private walletModel: Model<Wallet>,
  ) {}

  private buildDateQuery(dateRangeDto: DateRangeDto) {
    const query: any = {};
    if (dateRangeDto.startDate || dateRangeDto.endDate) {
      query.createdAt = {};
      if (dateRangeDto.startDate) {
        query.createdAt.$gte = new Date(dateRangeDto.startDate);
      }
      if (dateRangeDto.endDate) {
        query.createdAt.$lte = new Date(dateRangeDto.endDate);
      }
    }
    return query;
  }

  async getRevenueReport(dateRangeDto: DateRangeDto) {
    const dateQuery = this.buildDateQuery(dateRangeDto);

    const [totalRevenue, totalRefunds, transactions] = await Promise.all([
      this.transactionModel.aggregate([
        {
          $match: {
            ...dateQuery,
            status: TransactionStatus.COMPLETED,
            type: { $ne: TransactionType.REFUND },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
      ]),
      this.transactionModel.aggregate([
        {
          $match: {
            ...dateQuery,
            type: TransactionType.REFUND,
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
      ]),
      this.transactionModel.aggregate([
        {
          $match: {
            ...dateQuery,
            status: TransactionStatus.COMPLETED,
          },
        },
        {
          $group: {
            _id: '$type',
            total: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    return {
      totalRevenue: totalRevenue[0]?.total || 0,
      totalTransactions: totalRevenue[0]?.count || 0,
      totalRefunds: totalRefunds[0]?.total || 0,
      refundCount: totalRefunds[0]?.count || 0,
      netRevenue: (totalRevenue[0]?.total || 0) - (totalRefunds[0]?.total || 0),
      byType: transactions,
    };
  }

  async getAgentReport(dateRangeDto: DateRangeDto) {
    const dateQuery = this.buildDateQuery(dateRangeDto);

    return this.transactionModel.aggregate([
      {
        $match: {
          ...dateQuery,
          agent: { $exists: true },
          status: TransactionStatus.COMPLETED,
        },
      },
      {
        $group: {
          _id: '$agent',
          totalCollections: { $sum: '$amount' },
          transactionCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'agents',
          localField: '_id',
          foreignField: '_id',
          as: 'agentDetails',
        },
      },
      {
        $unwind: '$agentDetails',
      },
      {
        $sort: { totalCollections: -1 },
      },
    ]);
  }

  async getGeneralReport(dateRangeDto: DateRangeDto) {
    const dateQuery = this.buildDateQuery(dateRangeDto);

    const [transactions, bills, agents] = await Promise.all([
      this.transactionModel.countDocuments(dateQuery),
      this.billModel.countDocuments(dateQuery),
      this.agentModel.countDocuments({ isActive: true }),
    ]);

    return {
      totalTransactions: transactions,
      totalBills: bills,
      activeAgents: agents,
      dateRange: {
        start: dateRangeDto.startDate,
        end: dateRangeDto.endDate,
      },
    };
  }

  async getRevenueSummary(dateRangeDto: DateRangeDto) {
    const dateQuery = this.buildDateQuery(dateRangeDto);

    return this.transactionModel.aggregate([
      {
        $match: {
          ...dateQuery,
          status: TransactionStatus.COMPLETED,
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          revenue: { $sum: '$amount' },
          transactions: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);
  }

  async getRevenueUnitSummary(dateRangeDto: DateRangeDto) {
    const dateQuery = this.buildDateQuery(dateRangeDto);

    return this.billModel.aggregate([
      {
        $match: {
          ...dateQuery,
          department: { $exists: true, $ne: null },
        },
      },
      {
        $group: {
          _id: '$department',
          totalRevenue: { $sum: '$amount' },
          paidAmount: { $sum: '$paidAmount' },
          billCount: { $sum: 1 },
        },
      },
      {
        $sort: { totalRevenue: -1 },
      },
    ]);
  }

  async exportToCSV(dateRangeDto: DateRangeDto): Promise<string> {
    const data = await this.getRevenueReport(dateRangeDto);

    const fields = ['totalRevenue', 'totalTransactions', 'totalRefunds', 'netRevenue'];
    const parser = new Parser({ fields });

    return parser.parse([data]);
  }

  async exportToExcel(dateRangeDto: DateRangeDto): Promise<Buffer> {
    const data = await this.getRevenueReport(dateRangeDto);

    const wb = new xl.Workbook();
    const ws = wb.addWorksheet('Revenue Report');

    // Headers
    ws.cell(1, 1).string('Metric');
    ws.cell(1, 2).string('Value');

    // Data
    ws.cell(2, 1).string('Total Revenue');
    ws.cell(2, 2).number(data.totalRevenue);

    ws.cell(3, 1).string('Total Transactions');
    ws.cell(3, 2).number(data.totalTransactions);

    ws.cell(4, 1).string('Total Refunds');
    ws.cell(4, 2).number(data.totalRefunds);

    ws.cell(5, 1).string('Net Revenue');
    ws.cell(5, 2).number(data.netRevenue);

    return wb.writeToBuffer();
  }
}
