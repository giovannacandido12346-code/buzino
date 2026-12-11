import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MotoristaDocument = HydratedDocument<Motorista>;

@Schema({ collection: 'motorista', timestamps: true })
export class Motorista {
  @Prop({ required: true })
  nome: string;

   @Prop({ required: true, unique: true })
  cnh: string;

  @Prop({ required: true })
  nascimento: Date;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  telefone: string;

  @Prop({ required: true, unique: true })
  placa: string;
 
  @Prop({ required: true })
  modelo: string;

  
  @Prop({ required: true })
  ano: number;

  @Prop({ default: "true" })
  ArCondicionado: boolean;
}

export const MotoristaSchema = SchemaFactory.createForClass(Motorista);
