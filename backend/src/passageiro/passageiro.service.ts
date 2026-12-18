import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Passageiro, PassageiroDocument } from './schemas/passageiro.schema';
import { NotFoundException } from '@nestjs/common';
import { CreatePassageiroDto } from './dto/create-passageiro.dto';
import { UpdatePassageiroDto } from './dto/update-passageiro.dto';

@Injectable()
export class PassageiroService {
  constructor(
    @InjectModel(Passageiro.name)
    private passageiroModel: Model<PassageiroDocument>,
  ) {}

  async buscarPorId(id: string) { return this.passageiroModel.findById(id).exec(); }

  async listarTodos() {
    return this.passageiroModel.find().exec();
  }

  async criar(dadosPassageiro: CreatePassageiroDto) {
    const novoPassageiro = new this.passageiroModel({ ...dadosPassageiro, senha: await bcrypt.hash(dadosPassageiro.senha, 12) });
    return novoPassageiro.save();
  }

  async updatePut(id: string, dados: UpdatePassageiroDto) {
    const dadosAtualizados = {
      ...dados,
      ...(dados.nascimento && {
        nascimento: new Date(dados.nascimento),
      }),
    };

    return this.passageiroModel.findByIdAndUpdate(id, dadosAtualizados, {
      new: true,
      runValidators: true,
    });
  }

  async updatePatch(id: string, dados: UpdatePassageiroDto) {
    const dadosAtualizados = {
      ...dados,
      ...(dados.nascimento && {
        nascimento: new Date(dados.nascimento),
      }),
    };

    return this.passageiroModel.findByIdAndUpdate(id, dadosAtualizados, {
      new: true,
    });
  }

  async remove(id: string): Promise<PassageiroDocument> {
    const removido = await this.passageiroModel.findByIdAndDelete(id).exec();

    if (!removido) {
      throw new NotFoundException('Passageiro não encontrado');
    }

    return removido;
  }
}
