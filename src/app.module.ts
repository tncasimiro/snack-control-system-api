import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { sequelizeConfig } from './config/sequelize.config';
import { AlunoModule } from './modules/aluno/aluno.module';
import { LancheModule } from './modules/lanche/lanche.module';

@Module({
  imports: [
    SequelizeModule.forRoot(sequelizeConfig),
    AlunoModule,
    LancheModule,
  ],
})
export class AppModule {}
