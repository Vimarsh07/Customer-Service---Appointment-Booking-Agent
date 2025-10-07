import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('entitlements')
export class Entitlement {
  @PrimaryGeneratedColumn() id: number;
  @Column() student_id: number;
  @Column() package_id: number;
  @Column() purchased_lessons: number;
  @Column({ default: 0 }) consumed_lessons: number;
}
