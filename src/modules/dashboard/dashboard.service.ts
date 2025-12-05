import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction, TransactionType, TransactionStatus } from '../../schemas/transaction.schema';
import { Bill } from '../../schemas/bill.schema';
import { Agent } from '../../schemas/agent.schema';

@Injectable()
export class DashboardService {
  constructor(
    @InjectModel(Transaction.name) private transactionModel: Model<Transaction>,
    @InjectModel(Bill.name) private billModel: Model<Bill>,
    @InjectModel(Agent.name) private agentModel: Model<Agent>,
  ) {}

  async getStats(period: 'daily' | 'monthly' | 'yearly' = 'monthly') {
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'daily':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'monthly':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'yearly':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
    }

    const [revenue, refunds, serviceCharges] = await Promise.all([
      this.transactionModel.aggregate([
        {
          $match: {
            createdAt: { $gte: startDate },
            status: TransactionStatus.COMPLETED,
            type: { $ne: TransactionType.REFUND },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
          },
        },
      ]),
      this.transactionModel.aggregate([
        {
          $match: {
            createdAt: { $gte: startDate },
            type: TransactionType.REFUND,
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
          },
        },
      ]),
      this.billModel.aggregate([
        {
          $match: {
            createdAt: { $gte: startDate },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
          },
        },
      ]),
    ]);

    return {
      period,
      revenue: revenue[0]?.total || 0,
      refunds: refunds[0]?.total || 0,
      serviceCharges: serviceCharges[0]?.total || 0,
      netRevenue: (revenue[0]?.total || 0) - (refunds[0]?.total || 0),
    };
  }

  async getRevenueTrends(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const trends = await this.transactionModel.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          status: TransactionStatus.COMPLETED,
          type: { $ne: TransactionType.REFUND },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          revenue: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    return trends.map((item) => ({
      date: item._id,
      revenue: item.revenue,
      transactions: item.count,
    }));
  }

  async getRevenueByDepartment() {
    return this.billModel.aggregate([
      {
        $match: {
          department: { $exists: true, $ne: null },
        },
      },
      {
        $group: {
          _id: '$department',
          totalRevenue: { $sum: '$amount' },
          totalBills: { $sum: 1 },
          paidAmount: { $sum: '$paidAmount' },
        },
      },
      {
        $sort: { totalRevenue: -1 },
      },
    ]);
  }

  async getAgentLeaderboard(limit: number = 10) {
    return this.agentModel
      .find({ isActive: true })
      .sort({ 'performanceStats.totalCollections': -1 })
      .limit(limit)
      .populate('userId', 'name email')
      .select('name agentId performanceStats')
      .exec();
  }

  async getOverview() {
    const [totalRevenue, totalTransactions, totalBills, totalAgents] = await Promise.all([
      this.transactionModel.aggregate([
        {
          $match: {
            status: TransactionStatus.COMPLETED,
            type: { $ne: TransactionType.REFUND },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
          },
        },
      ]),
      this.transactionModel.countDocuments({ status: TransactionStatus.COMPLETED }),
      this.billModel.countDocuments(),
      this.agentModel.countDocuments({ isActive: true }),
    ]);

    return {
      totalRevenue: totalRevenue[0]?.total || 0,
      totalTransactions,
      totalBills,
      totalAgents,
    };
  }
}
