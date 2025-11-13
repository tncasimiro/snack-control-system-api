import { Injectable } from '@nestjs/common';
import { LancheRepository } from './lanche.repository';

@Injectable()
export class LancheService {
  constructor(private repo: LancheRepository) {}

  create(dto) {
    return this.repo.create(dto);
  }

  listByDate(dateStr: string) {
    return this.repo.findByDate(dateStr);
  }

  findOne(id: number) {
    return this.repo.findOne(id);
  }

  deliver(id: number) {
    return this.repo.markDelivered(id).then(() => this.repo.findOne(id));
  }
}
