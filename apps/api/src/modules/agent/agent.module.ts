import { Module } from '@nestjs/common';
import { AgentController } from './agent.controller';
import { LlmService } from './llm.service';
import { ToolsService } from './tools.service';
import { BookingModule } from '../booking/booking.module';
import { FaqModule } from '../faq/faq.module';

@Module({
  imports: [BookingModule,FaqModule],
  controllers: [AgentController],
  providers: [LlmService, ToolsService],
})
export class AgentModule {}
