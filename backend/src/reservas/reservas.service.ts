import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reserva, ReservaDocument } from './schemas/reserva.schema';
import { Viagens, ViagensDocument } from '../viagens/schemas/viagens.schemas';
import { CreateReservaDto } from './dto/create-reserva.dto';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator';

@Injectable()
export class ReservasService {
  constructor(
    @InjectModel(Reserva.name) private readonly reservas: Model<ReservaDocument>,
    @InjectModel(Viagens.name) private readonly viagens: Model<ViagensDocument>,
  ) {}
  async criar(user: AuthenticatedUser, dto: CreateReservaDto) {
    const viagem = await this.viagens.findById(dto.viagemId).exec();
    if (!viagem) throw new NotFoundException('Carona não encontrada.');
    const existe = await this.reservas.exists({ passageiroId: user.sub, viagemId: dto.viagemId });
    if (existe) throw new ConflictException('Você já reservou esta carona.');
    const reserva = await this.reservas.create({ passageiroId: user.sub, viagemId: dto.viagemId });
    return { ...reserva.toObject(), viagem };
  }
  async minhas(user: AuthenticatedUser) {
    const reservas = await this.reservas.find({ passageiroId: user.sub }).sort({ createdAt: -1 }).lean().exec();
    const viagens = await Promise.all(reservas.map(r => this.viagens.findById(r.viagemId).lean().exec()));
    return reservas.flatMap((reserva, i) => {
      const viagem = viagens[i];
      if (!viagem) return [];
      return [{ ...viagem, statusReserva: reserva.status, reservaId: reserva._id }];
    });
  }
}
