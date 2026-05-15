import { Body, Controller, Get, Post } from '@nestjs/common';
import { PriceService } from './price.service';

@Controller('price')
export class PriceController {
  constructor(private readonly priceService: PriceService) {}

  @Post()
  create(@Body() body: { value: number; productId: number }) {
    return this.priceService.create(body);
  }

  @Get()
  findAll() {
    return this.priceService.findAll();
  }
}
