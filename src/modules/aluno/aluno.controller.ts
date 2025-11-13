import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { AlunoService } from './aluno.service';
import { CreateAlunoDto } from './dtos/create-aluno.dto';
import { UpdateAlunoDto } from './dtos/update-aluno.dto';

@Controller('aluno')
export class AlunoController {
  constructor(private service: AlunoService) {}

  @Post()
  create(@Body() dto: CreateAlunoDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAlunoDto) {
    return this.service.update(Number(id), dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.delete(Number(id));
  }
}
