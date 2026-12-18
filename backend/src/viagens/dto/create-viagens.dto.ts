import { ApiProperty } from '@nestjs/swagger';

export class CreatePassageiroDto {
  @ApiProperty({ description: 'Nome completo do passageiro' })
  nome: string;

  @ApiProperty({ description: 'CPF do passageiro' })
  cpf: string;

  @ApiProperty({
    description: 'Data de nascimento',
    example: '2000-05-20',
  })
  nascimento: string;

  @ApiProperty({
    description: 'Senha com no mínimo 8 caracteres',
    minLength: 8,
  })
  senha: string;

  @ApiProperty({ description: 'E-mail do passageiro' })
  email: string;

  @ApiProperty({ description: 'Telefone do passageiro' })
  telefone: string;
}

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
