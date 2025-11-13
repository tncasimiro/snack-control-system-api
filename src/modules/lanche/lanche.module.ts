import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Lanche } from './models/lanche.model';
import { LancheController } from './lanche.controller';
import { LancheService } from './lanche.service';
import { LancheRepository } from './lanche.repository';

@Module({
  imports: [SequelizeModule.forFeature([Lanche])],
  controllers: [LancheController],
  providers: [LancheService, LancheRepository],
  exports: [LancheService],
})
export class LancheModule {}
