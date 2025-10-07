import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn() id: number;
  @Column() student_id: number;
  @Column() instructor_id: number;
  @Column({ type: 'datetime2' }) start_at: Date;
  @Column({ type: 'datetime2' }) end_at: Date;
  @Column({ type: 'varchar', length: 20 }) status: string; // SCHEDULED|COMPLETED|CANCELLED|NO_SHOW
  @Column({ type: 'varchar', length: 20 }) source: string; // AGENT|PORTAL|ADMIN
}
