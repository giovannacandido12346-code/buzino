import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ViagensDocument = HydratedDocument<Viagens>;

@Schema({ collection: 'viagens' })
export class Viagens {
  @Prop({ required: true })
  id_motorista: string;

  @Prop({ required: true })
  nome: string;

  @Prop({ required: true })
  placa: string;

  @Prop({ required: true })
  modelo_carro: string;

  @Prop({ required: true })
  ano_carro: string;

  @Prop({ required: true })
  ar_condicionado: boolean;

  @Prop({ required: true })
  origem: string;

  @Prop({ required: true })
  data_partida: Date;

  @Prop({ required: true })
  horario_partida: string;

  @Prop({ required: true })
  duracao: string;

  @Prop({ required: true })
  destino: string;

  @Prop({ required: true })
  contribuicaopass: number;
}

export const ViagensSchema = SchemaFactory.createForClass(Viagens);
