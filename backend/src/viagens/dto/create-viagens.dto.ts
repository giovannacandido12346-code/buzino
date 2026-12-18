import {
  IsBoolean,
  IsDateString,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';

export class CreateViagensDto {
  @IsMongoId()
  @IsNotEmpty()
  id_motorista: string;

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  placa: string;

  @IsString()
  @IsNotEmpty()
  modelo_carro: string;

  @IsString()
  @IsNotEmpty()
  ano_carro: string;

  @IsBoolean()
  ar_condicionado: boolean;

  @IsString()
  @IsNotEmpty()
  origem: string;

  @IsDateString()
  data_partida: string;

  @IsString()
  @IsNotEmpty()
  horario_partida: string;

  @IsString()
  @IsNotEmpty()
  duracao: string;

  @IsString()
  @IsNotEmpty()
  destino: string;

  @IsNumber()
  @Min(0)
  contribuicaopass: number;
}
