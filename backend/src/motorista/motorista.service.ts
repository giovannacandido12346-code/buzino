import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatemotoristaDto } from './dto/create-motorista.dto';
import { Motorista, MotoristaDocument } from './schemas/motorista.schema';


@Injectable()
export class MotoristaService {
  constructor(
    @InjectModel(Motorista.name)
    private readonly motoristaModel: Model<Motorista>,
  ) {}

  async create(createMotoristaDto: CreatemotoristaDto): Promise<MotoristaDocument> {
    const novoMotorista = new this.motoristaModel({ ...createMotoristaDto, senha: await bcrypt.hash(createMotoristaDto.senha, 12) });
    return novoMotorista.save();
  }

  async findAll(): Promise<MotoristaDocument[]> {
    return this.motoristaModel.find().exec();
  }

  async findOne(id: string): Promise<MotoristaDocument> {
    const motorista = await this.motoristaModel.findById(id).exec();
    if (!motorista) {
      throw new Error('Motorista não encontrado');
    }
    return motorista;
  }

async update(
    id: string,
    updateData: Partial<CreatemotoristaDto>,
  ): Promise<MotoristaDocument> {
    const motorista = await this.motoristaModel
      .findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!motorista) {
      throw new NotFoundException('Motorista não encontrado');
    }

    return motorista;
  }

async updatePut(
    id: string,
    updateData: Partial<Motorista>,
  ): Promise<MotoristaDocument> {
    const motorista = await this.motoristaModel
      .findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!motorista) {
      throw new NotFoundException('Motorista não encontrado');
    }

    return motorista;
  }

  async updatePatch(
    id: string,
    partialData: Partial<Motorista>,
  ): Promise<MotoristaDocument> {
    const motorista = await this.motoristaModel
      .findByIdAndUpdate(
        id,
        { $set: partialData },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    if (!motorista) {
      throw new NotFoundException('Motorista não encontrado');
    }

    return motorista;
  }
  async remove(id: string): Promise<MotoristaDocument> {
  const removido = await this.motoristaModel.findByIdAndDelete(id).exec();

  if (!removido) {
    throw new NotFoundException('Motorista não encontrado');
  }

  return removido;
}
}