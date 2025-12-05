import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';
import { ReportsService } from './reports.service';
import { DateRangeDto } from '../../common/dto/date-range.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('revenue')
  @ApiOperation({ summary: 'Get revenue report' })
  @ApiResponse({ status: 200, description: 'Revenue report data' })
  getRevenueReport(@Query() dateRangeDto: DateRangeDto) {
    return this.reportsService.getRevenueReport(dateRangeDto);
  }

  @Get('agent')
  @ApiOperation({ summary: 'Get agent performance report' })
  @ApiResponse({ status: 200, description: 'Agent report data' })
  getAgentReport(@Query() dateRangeDto: DateRangeDto) {
    return this.reportsService.getAgentReport(dateRangeDto);
  }

  @Get('general')
  @ApiOperation({ summary: 'Get general report' })
  @ApiResponse({ status: 200, description: 'General report data' })
  getGeneralReport(@Query() dateRangeDto: DateRangeDto) {
    return this.reportsService.getGeneralReport(dateRangeDto);
  }

  @Get('revenue-summary')
  @ApiOperation({ summary: 'Get revenue summary' })
  @ApiResponse({ status: 200, description: 'Revenue summary data' })
  getRevenueSummary(@Query() dateRangeDto: DateRangeDto) {
    return this.reportsService.getRevenueSummary(dateRangeDto);
  }

  @Get('revenue-unit-summary')
  @ApiOperation({ summary: 'Get revenue unit summary' })
  @ApiResponse({ status: 200, description: 'Revenue unit summary data' })
  getRevenueUnitSummary(@Query() dateRangeDto: DateRangeDto) {
    return this.reportsService.getRevenueUnitSummary(dateRangeDto);
  }

  @Get('export/csv')
  @ApiOperation({ summary: 'Export report as CSV' })
  @ApiResponse({ status: 200, description: 'CSV file' })
  async exportCSV(@Query() dateRangeDto: DateRangeDto, @Res() res: Response) {
    const csv = await this.reportsService.exportToCSV(dateRangeDto);
    res.header('Content-Type', 'text/csv');
    res.header('Content-Disposition', 'attachment; filename=report.csv');
    res.send(csv);
  }

  @Get('export/excel')
  @ApiOperation({ summary: 'Export report as Excel' })
  @ApiResponse({ status: 200, description: 'Excel file' })
  async exportExcel(@Query() dateRangeDto: DateRangeDto, @Res() res: Response) {
    const buffer = await this.reportsService.exportToExcel(dateRangeDto);
    res.header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.header('Content-Disposition', 'attachment; filename=report.xlsx');
    res.send(buffer);
  }
}
