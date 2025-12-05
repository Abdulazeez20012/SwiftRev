import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { SearchTransactionDto } from './dto/search-transaction.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new transaction' })
  @ApiResponse({ status: 201, description: 'Transaction created successfully' })
  create(@Body() createTransactionDto: CreateTransactionDto, @CurrentUser() user) {
    return this.transactionsService.create(createTransactionDto, user.sub);
  }

  @Post(':id/refund')
  @ApiOperation({ summary: 'Refund a transaction' })
  @ApiResponse({ status: 201, description: 'Transaction refunded successfully' })
  refund(@Param('id') id: string, @CurrentUser() user) {
    return this.transactionsService.refund(id, user.sub);
  }

  @Get()
  @ApiOperation({ summary: 'Get all transactions' })
  @ApiResponse({ status: 200, description: 'List of transactions' })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.transactionsService.findAll(paginationDto);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search transactions' })
  @ApiResponse({ status: 200, description: 'Search results' })
  search(@Query() searchDto: SearchTransactionDto, @Query() paginationDto: PaginationDto) {
    return this.transactionsService.search(searchDto, paginationDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get transaction by ID' })
  @ApiResponse({ status: 200, description: 'Transaction details' })
  findOne(@Param('id') id: string) {
    return this.transactionsService.findById(id);
  }
}
