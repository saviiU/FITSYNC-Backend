import { Controller, Get, Param, ParseUUIDPipe, Patch, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  @Get('by-user/:userId')
  list(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Query('unread') unread?: string,
  ) {
    return this.service.findByUser(userId, unread === 'true');
  }

  @Patch(':id/read')
  read(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.markRead(id);
  }
}