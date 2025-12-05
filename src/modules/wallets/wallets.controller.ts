import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { WalletsService } from './wallets.service';
import { TopUpWalletDto } from './dto/topup-wallet.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Wallets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Get('patient/:patientId')
  @ApiOperation({ summary: 'Get wallet by patient ID' })
  @ApiResponse({ status: 200, description: 'Wallet details' })
  findByPatient(@Param('patientId') patientId: string) {
    return this.walletsService.findByPatient(patientId);
  }

  @Post('topup')
  @ApiOperation({ summary: 'Top up wallet' })
  @ApiResponse({ status: 200, description: 'Wallet topped up successfully' })
  topUp(@Body() topUpWalletDto: TopUpWalletDto) {
    return this.walletsService.topUp(
      topUpWalletDto.patientId,
      topUpWalletDto.amount,
      null,
      topUpWalletDto.description,
    );
  }

  @Get('patient/:patientId/history')
  @ApiOperation({ summary: 'Get wallet transaction history' })
  @ApiResponse({ status: 200, description: 'Wallet history' })
  getHistory(@Param('patientId') patientId: string) {
    return this.walletsService.getHistory(patientId);
  }

  @Get('low-balance')
  @ApiOperation({ summary: 'Get wallets with low balance' })
  @ApiResponse({ status: 200, description: 'List of low balance wallets' })
  getLowBalanceWallets() {
    return this.walletsService.getLowBalanceWallets();
  }
}
