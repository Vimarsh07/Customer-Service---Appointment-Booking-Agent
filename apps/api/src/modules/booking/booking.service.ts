import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Appointment } from '../../entities/appointment.entity';
import { Entitlement } from '../../entities/entitlement.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Appointment) private appts: Repository<Appointment>,
    @InjectRepository(Entitlement) private ents: Repository<Entitlement>,
  ) {}

  async schedule(dto: { studentId: number; instructorId: number; startAt: Date; endAt: Date; source: 'AGENT'|'PORTAL'|'ADMIN' }) {
    // Simple overlap check for instructor
    const clash = await this.appts.findOne({ where: {
      instructor_id: dto.instructorId,
      start_at: Between(dto.startAt, dto.endAt)
    }});
    if (clash) throw new BadRequestException('Instructor already booked for that time.');

    const entitlement = await this.ents.findOne({ where: { student_id: dto.studentId } });
    if (!entitlement || entitlement.consumed_lessons >= entitlement.purchased_lessons) {
      throw new BadRequestException('No remaining lesson credits.');
    }
    const created = await this.appts.save({ student_id: dto.studentId, instructor_id: dto.instructorId, start_at: dto.startAt, end_at: dto.endAt, status: 'SCHEDULED', source: dto.source });
    await this.ents.update(entitlement.id, { consumed_lessons: entitlement.consumed_lessons + 1 });
    return created;
  }

  async cancel(appointmentId: number) {
    const appt = await this.appts.findOneBy({ id: appointmentId });
    if (!appt) throw new BadRequestException('Not found');
    appt.status = 'CANCELLED';
    return this.appts.save(appt);
  }
}
