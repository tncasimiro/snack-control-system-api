import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Aluno } from './models/aluno.model';

@Injectable()
export class AlunoRepository {
  constructor(@InjectModel(Aluno) private alunoModel: typeof Aluno) {}

  create(payload: Partial<Aluno>) {
    return this.alunoModel.create(payload);
  }

  update(id: number, payload: Partial<Aluno>) {
    return this.alunoModel.update(payload, { where: { id } });
  }

  findAll() {
    return this.alunoModel.findAll({ attributes: ['id', 'nome', 'ra'] });
  }

  findOne(id: number) {
    return this.alunoModel.findByPk(id);
  }

  delete(id: number) {
    return this.alunoModel.destroy({ where: { id } });
  }
}
