import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, VerificationStatus } from '../users/user.entity';
import { Payment, PaymentStatus } from '../payments/payment.entity';

@Injectable()
export class AdminDashboardService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Payment) private readonly payments: Repository<Payment>,
  ) {}

  async getSummary() {
    const [pending, verified, rejected] = await Promise.all([
      this.users.count({ where: { verificationStatus: VerificationStatus.PENDING } }),
      this.users.count({ where: { verificationStatus: VerificationStatus.VERIFIED } }),
      this.users.count({ where: { verificationStatus: VerificationStatus.REJECTED } }),
    ]);

    const rows = await this.payments
      .createQueryBuilder('p')
      .select('p.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .addSelect('COALESCE(SUM(p.amount), 0)', 'total')
      .groupBy('p.status')
      .getRawMany<{ status: PaymentStatus; count: string; total: string }>();

    const byStatus = rows.map((r) => ({
      status: r.status,
      count: Number(r.count),
      total: Number(r.total),
    }));
    const totalPaid = byStatus.find((r) => r.status === PaymentStatus.PAID)?.total ?? 0;

    return {
      accounts: { pending, verified, rejected, total: pending + verified + rejected },
      payments: { totalPaid, byStatus },
    };
  }
}