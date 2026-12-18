import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Motorista, MotoristaSchema } from './schemas/motorista.schema';
import {  MotoristaController } from './motorista.controller';
import { MotoristaService } from './motorista.service';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: Motorista.name, schema: MotoristaSchema },
    ]),
  ],
  controllers: [MotoristaController],
  providers: [MotoristaService],
})
export class MotoristaModule {}