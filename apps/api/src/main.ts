import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: (process.env.CORS_ORIGINS || 'http://localhost:4200').split(','), credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  await app.listen(process.env.API_PORT || 4000);
  console.log(`API listening on http://localhost:${process.env.API_PORT || 4000}`);
}
bootstrap();
