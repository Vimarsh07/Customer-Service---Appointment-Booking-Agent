import { Body, Controller, Param, Patch, Post } from '@nestjs/common';
import { BookingService } from './booking.service';

@Controller('v1/appointments')
export class BookingController {
  constructor(private booking: BookingService) {}

  @Post()
  create(@Body() body: { studentId: number; instructorId: number; startAt: string; endAt: string; }) {
    return this.booking.schedule({ studentId: body.studentId, instructorId: body.instructorId, startAt: new Date(body.startAt), endAt: new Date(body.endAt), source: 'AGENT' });
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string) { return this.booking.cancel(Number(id)); }
}
