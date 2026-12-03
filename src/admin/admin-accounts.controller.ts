import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { AdminAccountsService } from './admin-accounts.service';
import { QueryAccountsDto } from './dto/query-accounts.dto';
import { RejectAccountDto } from './dto/reject-account.dto';

@ApiTags('Admin - Accounts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('admin/accounts')
export class AdminAccountsController {
  constructor(private readonly service: AdminAccountsService) {}

  @Get()
  list(@Query() q: QueryAccountsDto) {
    return this.service.findAll(q.status);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id/verify')
  verify(@Param('id', ParseUUIDPipe) id: string, @Req() req: any) {
    return this.service.verify(id, req.user.id);
  }

  @Patch(':id/reject')
  reject(@Param('id', ParseUUIDPipe) id: string, @Body() dto: RejectAccountDto, @Req() req: any) {
    return this.service.reject(id, req.user.id, dto.reason);
  }
}