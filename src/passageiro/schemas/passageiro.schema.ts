
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PassageiroDocument = HydratedDocument<Passageiro>;

@Schema({ collection: 'passageiros' })
export class Passageiro {

  @Prop()
  nome: string;

  @Prop()
  cpf: string;

  @Prop()
  nascimento: Date;

  @Prop({
    type: String,
    enum: ['rua', 'numero', 'cidade', 'uf'],
  })
  endereco: string;

  @Prop()
  email: string;

  @Prop()
  telefone: string;

}

export const PassageiroSchema =
  SchemaFactory.createForClass(Passageiro);
