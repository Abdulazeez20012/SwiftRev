import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  @ApiQuery({ name: 'period', enum: ['daily', 'monthly', 'yearly'], required: false })
  @ApiResponse({ status: 200, description: 'Dashboard statistics' })
  getStats(@Query('period') period?: 'daily' | 'monthly' | 'yearly') {
    return this.dashboardService.getStats(period);
  }

  @Get('revenue-trends')
  @ApiOperation({ summary: 'Get revenue trends' })
  @ApiQuery({ name: 'days', type: Number, required: false })
  @ApiResponse({ status: 200, description: 'Revenue trends data' })
  getRevenueTrends(@Query('days') days?: number) {
    return this.dashboardService.getRevenueTrends(days ? parseInt(days.toString()) : 30);
  }

  @Get('revenue-by-department')
  @ApiOperation({ summary: 'Get revenue breakdown by department' })
  @ApiResponse({ status: 200, description: 'Revenue by department' })
  getRevenueByDepartment() {
    return this.dashboardService.getRevenueByDepartment();
  }

  @Get('agent-leaderboard')
  @ApiOperation({ summary: 'Get agent performance leaderboard' })
  @ApiQuery({ name: 'limit', type: Number, required: false })
  @ApiResponse({ status: 200, description: 'Agent leaderboard' })
  getAgentLeaderboard(@Query('limit') limit?: number) {
    return this.dashboardService.getAgentLeaderboard(limit ? parseInt(limit.toString()) : 10);
  }

  @Get('overview')
  @ApiOperation({ summary: 'Get dashboard overview' })
  @ApiResponse({ status: 200, description: 'Dashboard overview' })
  getOverview() {
    return this.dashboardService.getOverview();
  }
}
