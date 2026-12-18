import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Reserva, ReservaSchema } from './schemas/reserva.schema';
import { Viagens, ViagensSchema } from '../viagens/schemas/viagens.schemas';
import { ReservasController } from './reservas.controller';
import { ReservasService } from './reservas.service';
@Module({
  imports: [AuthModule, MongooseModule.forFeature([{ name: Reserva.name, schema: ReservaSchema }, { name: Viagens.name, schema: ViagensSchema }])],
  controllers: [ReservasController], providers: [ReservasService],
})
export class ReservasModule {}
