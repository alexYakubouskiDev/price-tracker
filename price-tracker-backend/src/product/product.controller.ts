import { Body, Controller, Get, Post } from '@nestjs/common';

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
}
