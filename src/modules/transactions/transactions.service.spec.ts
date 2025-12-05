import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { TransactionsService } from './transactions.service';
import { Transaction } from '../../schemas/transaction.schema';
import { BillsService } from '../bills/bills.service';
import { WalletsService } from '../wallets/wallets.service';
import { AgentsService } from '../agents/agents.service';
import { NotificationsService } from '../notifications/notifications.service';

describe('TransactionsService', () => {
  let service: TransactionsService;

  const mockTransactionModel = {
    new: jest.fn(),
    constructor: jest.fn(),
    find: jest.fn(),
    findById: jest.fn(),
    countDocuments: jest.fn(),
    aggregate: jest.fn(),
    save: jest.fn(),
  };

  const mockBillsService = {};
  const mockWalletsService = {};
  const mockAgentsService = {};
  const mockNotificationsService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionsService,
        { provide: getModelToken(Transaction.name), useValue: mockTransactionModel },
        { provide: BillsService, useValue: mockBillsService },
        { provide: WalletsService, useValue: mockWalletsService },
        { provide: AgentsService, useValue: mockAgentsService },
        { provide: NotificationsService, useValue: mockNotificationsService },
      ],
    }).compile();

    service = module.get<TransactionsService>(TransactionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
