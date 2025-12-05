import { IsOptional, IsString, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { BillStatus } from '../../../schemas/bill.schema';

export class SearchBillDto {
  @ApiPropertyOptional({ example: 'John Doe' })
  @IsOptional()
  @IsString()
  customerName?: string;

  @ApiPropertyOptional({ example: '+1234567890' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'PAY-123' })
  @IsOptional()
  @IsString()
  payerNumber?: string;

  @ApiPropertyOptional({ example: 'BILL-123' })
  @IsOptional()
  @IsString()
  billNumber?: string;

  @ApiPropertyOptional({ example: 'INV-123' })
  @IsOptional()
  @IsString()
  invoiceNumber?: string;

  @ApiPropertyOptional({ enum: BillStatus })
  @IsOptional()
  @IsEnum(BillStatus)
  status?: BillStatus;
}
