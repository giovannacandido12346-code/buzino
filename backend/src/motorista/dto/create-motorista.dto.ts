import {
  IsBoolean,
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsString,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatemotoristaDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  cnh: string;

  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  nascimento: Date;

  @IsString()
  @MinLength(8)
  senha: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  telefone: string;

  @IsString()
  @IsNotEmpty()
  placa: string;

  @IsString()
  @IsNotEmpty()
  modelo: string;

  @IsNumber()
  @IsNotEmpty()
  ano: number;

  @IsBoolean()
  @IsNotEmpty()
  ArCondicionado: boolean;
}
