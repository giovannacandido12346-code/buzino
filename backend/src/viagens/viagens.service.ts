import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CreateViagensDto } from './dto/create-viagens.dto';
import { Viagens, ViagensDocument } from './schemas/viagens.schemas';
import { BuscarViagensDto } from './dto/buscar-viagens.dto';
import { UpdateViagensDto } from './dto/update-viagens.dto';
import { Model } from 'mongoose';

@Injectable()
export class ViagensService {
  constructor(
    @InjectModel(Viagens.name)
    private readonly viagensModel: Model<ViagensDocument>,
  ) {}

  async create(createViagensDto: CreateViagensDto): Promise<ViagensDocument> {
    const novaViagem = new this.viagensModel(createViagensDto);
    return novaViagem.save();
  }

  async findAll(): Promise<ViagensDocument[]> {
    return this.viagensModel.find().exec();
  }

  async findOne(id: string): Promise<ViagensDocument> {
    const viagem = await this.viagensModel.findById(id).exec();
    if (!viagem) {
      throw new NotFoundException('Viagem não encontrada');
    }
    return viagem;
  }

  async updatePut(
    id: string,
    updateData: Partial<UpdateViagensDto>,
  ): Promise<ViagensDocument> {
    const viagem = await this.viagensModel
      .findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!viagem) {
      throw new NotFoundException('Viagem não encontrada');
    }
    return viagem;
  }

  async updatePatch(
    id: string,
    partialData: Partial<UpdateViagensDto>,
  ): Promise<ViagensDocument> {
    const viagem = await this.viagensModel
      .findByIdAndUpdate(
        id,
        { $set: partialData },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    if (!viagem) {
      throw new NotFoundException('Viagem não encontrada');
    }
    return viagem;
  }

  async remove(id: string): Promise<ViagensDocument> {
    const removida = await this.viagensModel.findByIdAndDelete(id).exec();
    if (!removida) {
      throw new NotFoundException('Viagem não encontrada');
    }
    return removida;
  }

  async buscarViagens(filtros: BuscarViagensDto) {
    const origem = filtros.cidade_origem.trim();
    const destino = filtros.cidade_destino.trim();

const consulta: Record<string, any> = {
  origem: {
    $regex: this.escaparRegex(origem),
    $options: 'i',
  },
  destino: {
    $regex: this.escaparRegex(destino),
    $options: 'i',
  },
};

    if (filtros.data_partida) {
      const inicio = new Date(`${filtros.data_partida}T00:00:00.000Z`);

      const fim = new Date(inicio);
      fim.setUTCDate(fim.getUTCDate() + 1);

      consulta.data_partida = {
        $gte: inicio,
        $lt: fim,
      };
    }

    return this.viagensModel
      .find(consulta)
      .sort({ data_partida: 1, horario_partida: 1 })
      .exec();
  }

  // Método auxiliar
  private escaparRegex(valor: string): string {
    return valor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
