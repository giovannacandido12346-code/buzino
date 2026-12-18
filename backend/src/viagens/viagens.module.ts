import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ViagensController } from './viagens.controller';
import { ViagensService } from './viagens.service';
import { Viagens, ViagensSchema } from './schemas/viagens.schemas';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([{ name: Viagens.name, schema: ViagensSchema }]),
  ],
  controllers: [ViagensController],
  providers: [ViagensService],
})
export class ViagensModule {}