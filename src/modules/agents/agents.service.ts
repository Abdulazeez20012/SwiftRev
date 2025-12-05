import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Agent } from '../../schemas/agent.schema';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IdGenerator } from '../../common/utils/id-generator.util';

@Injectable()
export class AgentsService {
  constructor(@InjectModel(Agent.name) private agentModel: Model<Agent>) {}

  async create(createAgentDto: CreateAgentDto, userId: string): Promise<Agent> {
    const agentId = IdGenerator.generateAgentId();

    const agent = new this.agentModel({
      ...createAgentDto,
      agentId,
      createdBy: userId,
      performanceStats: {
        totalCollections: 0,
        numberOfTransactions: 0,
        successfulTransactions: 0,
        failedTransactions: 0,
        lastUpdated: new Date(),
      },
    });

    return agent.save();
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.agentModel
        .find()
        .populate('userId', 'name email role')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.agentModel.countDocuments(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Agent> {
    const agent = await this.agentModel.findById(id).populate('userId', 'name email role').exec();

    if (!agent) {
      throw new NotFoundException('Agent not found');
    }

    return agent;
  }

  async getLeaderboard(limit: number = 10) {
    return this.agentModel
      .find({ isActive: true })
      .sort({ 'performanceStats.totalCollections': -1 })
      .limit(limit)
      .populate('userId', 'name email')
      .exec();
  }

  async updatePerformanceStats(agentId: string, amount: number, isSuccess: boolean): Promise<void> {
    const updateData: any = {
      $inc: {
        'performanceStats.numberOfTransactions': 1,
      },
      $set: {
        'performanceStats.lastUpdated': new Date(),
      },
    };

    if (isSuccess) {
      updateData.$inc['performanceStats.totalCollections'] = amount;
      updateData.$inc['performanceStats.successfulTransactions'] = 1;
    } else {
      updateData.$inc['performanceStats.failedTransactions'] = 1;
    }

    await this.agentModel.findByIdAndUpdate(agentId, updateData);
  }

  async update(id: string, updateAgentDto: UpdateAgentDto): Promise<Agent> {
    const agent = await this.agentModel
      .findByIdAndUpdate(id, updateAgentDto, { new: true })
      .populate('userId', 'name email')
      .exec();

    if (!agent) {
      throw new NotFoundException('Agent not found');
    }

    return agent;
  }

  async remove(id: string): Promise<void> {
    const result = await this.agentModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Agent not found');
    }
  }
}
