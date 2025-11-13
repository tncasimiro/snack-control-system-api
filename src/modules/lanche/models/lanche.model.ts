import { Column, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'lanches', timestamps: false })
export class Lanche extends Model<Lanche> {
  @Column({ primaryKey: true, autoIncrement: true })
  id: number;

  @Column
  dataLiberacao: string;

  @Column
  alunoId: number;

  @Column({ defaultValue: false })
  entregue: boolean;
}
