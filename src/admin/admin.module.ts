import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { AdminAccountsController } from './admin-accounts.controller';
import { AdminAccountsService } from './admin-accounts.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [AdminAccountsController],
  providers: [AdminAccountsService],
})
export class AdminModule {}