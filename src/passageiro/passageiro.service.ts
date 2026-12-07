
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Passageiro,
  PassageiroDocument,
} from './schemas/passageiro.schema';

@Injectable()
export class PassageiroService {

  constructor(
    @InjectModel(Passageiro.name)
    private passageiroModel: Model<PassageiroDocument>,
  ) {}

  async listarTodos(): Promise<PassageiroDocument[]> {
    return this.passageiroModel.find().exec();
  }

}
