import { PartialType } from '@nestjs/swagger';
import { CreateBillDto } from './create-bill.dto';
import { IsEnum, IsOptional, IsNumber } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { BillStatus } from '../../../schemas/bill.schema';

export class UpdateBillDto extends PartialType(CreateBillDto) {
  @ApiPropertyOptional({ enum: BillStatus })
  @IsOptional()
  @IsEnum(BillStatus)
  status?: BillStatus;

  @ApiPropertyOptional({ example: 500.0 })
  @IsOptional()
  @IsNumber()
  paidAmount?: number;
}
