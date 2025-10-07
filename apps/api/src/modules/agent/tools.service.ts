import { Injectable } from '@nestjs/common';
import { BookingService } from '../booking/booking.service';

@Injectable()
export class ToolsService {
  constructor(private booking: BookingService) {}

  async schedule_lesson(args: { studentId: number; instructorId: number; startAt: string; endAt: string }) {
    return this.booking.schedule({ ...args, startAt: new Date(args.startAt), endAt: new Date(args.endAt), source: 'AGENT' });
  }

  async cancel_lesson(args: { appointmentId: number }) {
    return this.booking.cancel(args.appointmentId);
  }
  async search_faq(args: { query: string; topK?: number }) { return this.faq.search(args.query, args.topK ?? 5); }
}
