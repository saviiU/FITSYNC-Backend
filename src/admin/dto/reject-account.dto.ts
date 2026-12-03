import { IsString, MinLength } from 'class-validator';

export class RejectAccountDto {
  @IsString()
  @MinLength(5)
  reason: string;
}