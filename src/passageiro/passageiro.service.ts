import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Passageiro, PassageiroDocument } from './schemas/passageiro.schema';
import { NotFoundException } from '@nestjs/common';
import { CreatePassageiroDto } from './dto/create-passageiro.dto';

@Injectable()
export class PassageiroService {
  constructor(
    @InjectModel(Passageiro.name)
    private passageiroModel: Model<PassageiroDocument>,
  ) {}

  async listarTodos() {
    return this.passageiroModel.find().exec();
  }
  //alteração: agora, utiliza o DTO
  //async criar(dadosPassageiro: any) 

  async criar(dadosPassageiro: CreatePassageiroDto){
    const novoPassageiro = new this.passageiroModel(dadosPassageiro);
    return novoPassageiro.save();
  }
  async updatePut(
    id: string,
    updateData: Partial<Passageiro>,
  ): Promise<PassageiroDocument> {
    const passageiro = await this.passageiroModel
      .findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!passageiro) {
      throw new NotFoundException('Passageiro não encontrado');
    }

    return passageiro;
  }

  async updatePatch(
    id: string,
    partialData: Partial<Passageiro>,
  ): Promise<PassageiroDocument> {
    const passageiro = await this.passageiroModel
      .findByIdAndUpdate(
        id,
        { $set: partialData },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    if (!passageiro) {
      throw new NotFoundException('Passageiro não encontrado');
    }

    return passageiro;
  }
  async remove(id: string): Promise<PassageiroDocument> {
  const removido = await this.passageiroModel.findByIdAndDelete(id).exec();

  if (!removido) {
    throw new NotFoundException('Passageiro não encontrado');
  }

  return removido;
}
}
