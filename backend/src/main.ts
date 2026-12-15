import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setServers } from 'node:dns/promises';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  setServers(['1.1.1.1']);

  const app = await NestFactory.create(AppModule);

  // Isso permite que os DTOs com class-validator sejam utilizados globalmente.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
