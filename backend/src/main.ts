import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setServers } from 'node:dns/promises';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  setServers(['1.1.1.1']);

  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);

  app.enableCors({
    origin: 'http://localhost:4200',
  });
}
void bootstrap();
