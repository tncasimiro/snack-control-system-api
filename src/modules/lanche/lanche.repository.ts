import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Lanche } from './models/lanche.model';

@Injectable()
export class LancheRepository {
  constructor(@InjectModel(Lanche) private lancheModel: typeof Lanche) {}

  create(payload: Partial<Lanche>) {
    return this.lancheModel.create(payload);
  }

  findByDate(dateStr: string) {
    return this.lancheModel.findAll({ where: { dataLiberacao: dateStr } });
  }

  findAll() {
    return this.lancheModel.findAll();
  }

  findOne(id: number) {
    return this.lancheModel.findByPk(id);
  }

  markDelivered(id: number) {
    return this.lancheModel.update({ entregue: true }, { where: { id } });
  }
}
