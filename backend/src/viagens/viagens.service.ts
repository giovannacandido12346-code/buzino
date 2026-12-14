import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateViagensDto } from './dto/create-viagens.dto';
import { Viagens, ViagensDocument } from './schemas/viagens.schemas';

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
    updateData: Partial<Viagens>,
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
    partialData: Partial<Viagens>,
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
}