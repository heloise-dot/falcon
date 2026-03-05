import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/user.entity';

@Entity('products')
export class Product {
  @ApiProperty() @PrimaryGeneratedColumn() id: number;
  @ApiProperty() @Column() name: string;
  @ApiProperty() @Column('text') description: string;
  @ApiProperty() @Column('decimal', { precision: 10, scale: 2 }) price: number;
  @ApiProperty() @Column({ default: 0 }) stock: number;
  @ApiProperty() @Column({ nullable: true }) imageUrl: string;
  @ManyToOne(() => User, { eager: false, nullable: true }) createdBy: User;
  @ApiProperty() @CreateDateColumn() createdAt: Date;
  @ApiProperty() @UpdateDateColumn() updatedAt: Date;
}
