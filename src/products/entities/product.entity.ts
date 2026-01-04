import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
import { BaseEntity } from '../../core/entities/base.entity';

@Entity('products')
export class ProductEntity extends BaseEntity {

  @Column({ length: 100 })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'int', default: 0 })
  stock: number;
}


// export class Product {
//     id: number;
//     name: string;
//     description: string;
//     price: string;
//     createdAT: Date;

//     constructor(id: number, name: string, description: string, price: string) {
//         this.id = id;
//         this.name = name;
//         this.description = description;
//         this.price = price;
//         this.createdAT = this.createdAT;

//     }
// }