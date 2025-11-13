import { Injectable } from '@nestjs/common';
import { AlunoRepository } from './aluno.repository';

@Injectable()
export class AlunoService {
  constructor(private repo: AlunoRepository) {}

  create(dto) {
    return this.repo.create(dto);
  }

  update(id: number, dto) {
    return this.repo.update(id, dto).then(() => this.repo.findOne(id));
  }

  findAll() {
    return this.repo.findAll();
  }

  findOne(id: number) {
    return this.repo.findOne(id);
  }

  delete(id: number) {
    return this.repo.delete(id);
  }
}
