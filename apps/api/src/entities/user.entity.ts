import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
export type Role = 'ADMIN'|'INSTRUCTOR'|'STUDENT';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'varchar', length: 20 }) role: Role;
  @Column({ nullable: true }) first_name?: string;
  @Column({ nullable: true }) last_name?: string;
  @Column({ unique: true, nullable: true }) email?: string;
  @Column({ unique: true, nullable: true }) phone?: string;
  @Column({ default: 'ACTIVE' }) status: string;
  @CreateDateColumn({ type: 'datetime2' }) created_at: Date;
  @UpdateDateColumn({ type: 'datetime2' }) updated_at: Date;
}
