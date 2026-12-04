import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { PaymentStatus } from '../payment.entity';

export class QueryPaymentsDto {
  @IsOptional()
  @IsEnum(PaymentStatus)
  status?: PaymentStatus;

  @IsOptional()
  @IsUUID()
  userId?: string;
}