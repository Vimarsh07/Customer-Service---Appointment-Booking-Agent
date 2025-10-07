import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import ormConfig from './config/orm.config';
import { AgentModule } from './modules/agent/agent.module';
import { PackagesModule } from './modules/packages/packages.module';
import { BookingModule } from './modules/booking/booking.module';

@Module({
  imports: [TypeOrmModule.forRoot(ormConfig), AgentModule, PackagesModule, BookingModule],
})
export class AppModule {}
