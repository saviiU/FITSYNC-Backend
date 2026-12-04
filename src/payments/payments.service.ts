import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus } from './payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { QueryPaymentsDto } from './dto/query-payments.dto';

@Injectable()
export class PaymentsService {
  constructor(@InjectRepository(Payment) private readonly repo: Repository<Payment>) {}

  create(dto: CreatePaymentDto) {
    return this.repo.save(
      this.repo.create({
        userId: dto.userId,
        amount: dto.amount,
        method: dto.method,
        description: dto.description ?? null,
      }),
    );
  }

  findAll(q: QueryPaymentsDto) {
    const where: Record<string, unknown> = {};
    if (q.status) where.status = q.status;
    if (q.userId) where.userId = q.userId;
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const p = await this.repo.findOne({ where: { id } });
    if (!p) throw new NotFoundException('Payment not found');
    return p;
  }

  async updateStatus(id: string, status: PaymentStatus) {
    const p = await this.findOne(id);
    p.status = status;
    p.paidAt = status === PaymentStatus.PAID ? new Date() : null;
    return this.repo.save(p);
  }
}