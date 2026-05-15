import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany();
  }

  create(data: { name: string; url: string }) {
    return this.prisma.product.create({
      data,
    });
  }

  findPrices(productId: number) {
    return this.prisma.price.findMany({
      where: {
        productId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  getLastPrice(productId: number) {
    return this.prisma.price.findFirst({
      where: { productId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
