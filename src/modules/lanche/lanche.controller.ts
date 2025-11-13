import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { LancheService } from './lanche.service';
import { CreateLancheDto } from './dtos/create-lanche.dto';

@Controller('lanche')
export class LancheController {
  constructor(private service: LancheService) {}

  @Post()
  create(@Body() dto: CreateLancheDto) {
    return this.service.create(dto);
  }

  @Get()
  list(@Query('date') date: string) {
    if (!date) return this.service.findAll();
    return this.service.listByDate(date);
  }

  @Post(':id/deliver')
  deliver(@Param('id') id: string) {
    return this.service.deliver(Number(id));
  }
}
