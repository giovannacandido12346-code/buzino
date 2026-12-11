
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Document } from 'mongoose';

export type PassageiroDocument = HydratedDocument<Passageiro>;

@Schema({ collection: 'passageiro', timestamps: true })
export class Passageiro extends Document {
  //  @Prop({ required: false })
  //  _id: string;

  @Prop({ required: true })
  nome: string;

  @Prop({ required: true, unique: true })
  cpf: string;

  @Prop({ required: true })
  nascimento: Date;

  @Prop({ type: Object, required: false })
  endereco: {
    rua?: string;
    numero?: string;
    cidade?: string;
    uf?: string;
  };

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  telefone: string;
}

export const PassageiroSchema = SchemaFactory.createForClass(Passageiro);
