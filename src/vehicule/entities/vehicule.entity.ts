import { Entity, ObjectIdColumn, ObjectId, Column } from 'typeorm';

@Entity('vehicule')
export class Vehicule {


@ObjectIdColumn()
  _id: ObjectId;

  @Column()
  Brand: string;

  @Column()
  Model: string; 

  @Column()
  Year: number;

  @Column()
  PricePerDay: number;

  @Column()
  Available: boolean;
}


