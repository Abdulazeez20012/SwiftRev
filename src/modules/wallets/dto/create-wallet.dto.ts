import { IsMongoId, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateWalletDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  patient: string;

  @ApiProperty({ example: 0 })
  @IsNumber()
  balance: number;

  @ApiPropertyOptional({ example: 100 })
  @IsOptional()
  @IsNumber()
  lowBalanceThreshold?: number;
}
