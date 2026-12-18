import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTransacaoDto {
  @IsString()
  @IsNotEmpty()
  id_cartao: string;

  @IsString()
  @IsNotEmpty()
  id_passageiro: string;

  @IsString()
  @IsNotEmpty()
  id_minhaviagem: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  contribuicaopass: number;

  @IsString()
  @IsNotEmpty()
  detalhes: string;

  @IsOptional()
  @IsDateString()
  hora_pagamento?: string;
}
