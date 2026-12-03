import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, VerificationStatus } from '../users/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/notification.entity';

@Injectable()
export class AdminAccountsService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly notifications: NotificationsService,
)   {}

  findAll(status?: VerificationStatus) {
    return this.users.find({
      where: status ? { verificationStatus: status } : {},
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Account not found');
    return user;
  }

  async verify(id: string, adminId: string) {
  const user = await this.findOne(id);
  if (user.verificationStatus === VerificationStatus.VERIFIED)
    throw new BadRequestException('Account already verified');
  user.verificationStatus = VerificationStatus.VERIFIED;
  user.rejectionReason = null;
  user.verifiedAt = new Date();
  user.verifiedBy = adminId;
  const saved = await this.users.save(user);
  await this.notifications.create(
    saved.id,
    NotificationType.ACCOUNT_VERIFIED,
    'Account verified',
    'Your account has been verified. You can now use all features.',
  );
  return saved;
}

  async reject(id: string, adminId: string, reason: string) {
  const user = await this.findOne(id);
  user.verificationStatus = VerificationStatus.REJECTED;
  user.rejectionReason = reason;
  user.verifiedAt = null;
  user.verifiedBy = adminId;
  const saved = await this.users.save(user);
  await this.notifications.create(
    saved.id,
    NotificationType.ACCOUNT_REJECTED,
    'Account rejected',
    `Your account was rejected: ${reason}`,
  );
  return saved;
}
}