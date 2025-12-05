import { IsString, IsNumber, IsMongoId, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TransactionType } from '../../../schemas/transaction.schema';

export class CreateTransactionDto {
  @ApiProperty({ enum: TransactionType, example: TransactionType.CASH })
  @IsEnum(TransactionType)
  type: TransactionType;

  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  bill: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  patient: string;

  @ApiPropertyOptional({ example: '507f1f77bcf86cd799439011' })
  @IsOptional()
  @IsMongoId()
  agent?: string;

  @ApiProperty({ example: 500.0 })
  @IsNumber()
  amount: number;

  @ApiPropertyOptional({ example: 'PAY-123456' })
  @IsOptional()
  @IsString()
  payerNumber?: string;

  @ApiPropertyOptional({ example: 'Cash payment' })
  @IsOptional()
  @IsString()
  paymentMethod?: string;

  @ApiPropertyOptional({ example: 'REF-123456' })
  @IsOptional()
  @IsString()
  referenceNumber?: string;

  @ApiPropertyOptional({ example: 'Payment notes' })
  @IsOptional()
  @IsString()
  notes?: string;
}
