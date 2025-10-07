import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('packages')
export class Package {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'nvarchar', length: 120 }) name: string;
  @Column({ type: 'nvarchar', nullable: true }) description?: string;
  @Column() lessons: number;
  @Column() lesson_minutes: number;
  @Column() price_cents: number;
  @Column({ type: 'bit', default: true }) active: boolean;
  @CreateDateColumn({ type: 'datetime2' }) created_at: Date;
  @UpdateDateColumn({ type: 'datetime2' }) updated_at: Date;
}
