import { Entity, ObjectIdColumn, ObjectId, Column } from 'typeorm';

@Entity('employees')
export class Employee {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  fullName: string;

  @Column()
  rank: number; 

  @Column()
  salary: number;
}