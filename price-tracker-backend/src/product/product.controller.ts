import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Post()
  create(@Body() body: { name: string; url: string }) {
    return this.productService.create(body);
  }

  @Get(':id/prices')
  findPrices(@Param('id') id: string) {
    return this.productService.findPrices(Number(id));
  }

  @Get(':id/last-price')
  getLastPrice(@Param('id') id: string) {
    return this.productService.getLastPrice(Number(id));
  }
}
