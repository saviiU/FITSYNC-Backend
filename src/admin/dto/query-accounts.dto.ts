import { IsEnum, IsOptional } from 'class-validator';
import { VerificationStatus } from '../../users/user.entity';

export class QueryAccountsDto {
  @IsOptional()
  @IsEnum(VerificationStatus)
  status?: VerificationStatus;
}