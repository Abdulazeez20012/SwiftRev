import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { BillsService } from './bills.service';
import { CreateBillDto } from './dto/create-bill.dto';
import { UpdateBillDto } from './dto/update-bill.dto';
import { SearchBillDto } from './dto/search-bill.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Bills')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('bills')
export class BillsController {
  constructor(private readonly billsService: BillsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new bill' })
  @ApiResponse({ status: 201, description: 'Bill created successfully' })
  create(@Body() createBillDto: CreateBillDto, @CurrentUser() user) {
    return this.billsService.create(createBillDto, user.sub);
  }

  @Get()
  @ApiOperation({ summary: 'Get all bills' })
  @ApiResponse({ status: 200, description: 'List of bills' })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.billsService.findAll(paginationDto);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search bills' })
  @ApiResponse({ status: 200, description: 'Search results' })
  search(@Query() searchDto: SearchBillDto, @Query() paginationDto: PaginationDto) {
    return this.billsService.search(searchDto, paginationDto);
  }

  @Get('overdue')
  @ApiOperation({ summary: 'Get overdue bills' })
  @ApiResponse({ status: 200, description: 'List of overdue bills' })
  getOverdueBills() {
    return this.billsService.getOverdueBills();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get bill by ID' })
  @ApiResponse({ status: 200, description: 'Bill details' })
  findOne(@Param('id') id: string) {
    return this.billsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update bill' })
  @ApiResponse({ status: 200, description: 'Bill updated successfully' })
  update(@Param('id') id: string, @Body() updateBillDto: UpdateBillDto, @CurrentUser() user) {
    return this.billsService.update(id, updateBillDto, user.sub);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete bill' })
  @ApiResponse({ status: 200, description: 'Bill deleted successfully' })
  remove(@Param('id') id: string) {
    return this.billsService.remove(id);
  }
}
