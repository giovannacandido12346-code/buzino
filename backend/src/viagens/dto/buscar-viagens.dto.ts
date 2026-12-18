import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class BuscarViagensDto {
  @IsString()
  @IsNotEmpty()
  cidade_origem: string;

  @IsString()
  @IsNotEmpty()
  cidade_destino: string;

  @IsOptional()
  @IsDateString()
  data_partida?: string;
}
