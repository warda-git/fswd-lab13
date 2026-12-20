import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  customer: string;

  @Column()
  address: string;

  @Column('simple-json')
  items: { id: number; name: string; price: number; quantity: number }[];

  @Column()
  total: number;
}
