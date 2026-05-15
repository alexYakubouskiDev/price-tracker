import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PriceService {
  constructor(private prisma: PrismaService) {}

  create(data: { value: number; productId: number }) {
    return this.prisma.price.create({
      data,
    });
  }

  findAll() {
    return this.prisma.price.findMany();
  }
}
