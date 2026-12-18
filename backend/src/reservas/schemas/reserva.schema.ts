import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type ReservaDocument = HydratedDocument<Reserva>;
@Schema({ collection: 'reservas', timestamps: true })
export class Reserva {
  @Prop({ required: true, index: true }) passageiroId: string;
  @Prop({ required: true, index: true }) viagemId: string;
  @Prop({ required: true, default: 'Pendente', enum: ['Pendente', 'Confirmada', 'Recusada'] }) status: string;
}
export const ReservaSchema = SchemaFactory.createForClass(Reserva);
ReservaSchema.index({ passageiroId: 1, viagemId: 1 }, { unique: true });
