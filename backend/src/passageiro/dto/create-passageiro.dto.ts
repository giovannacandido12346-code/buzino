import { IsString, IsNotEmpty, IsEmail, IsDateString, IsOptional, IsObject, MinLength } from 'class-validator';

export class CreatePassageiroDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  cpf: string;

  @IsDateString()
  @IsNotEmpty()
  nascimento: string;

  @IsString()
  @MinLength(8)
  senha: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  telefone: string;

  @IsOptional()
  @IsObject()
  endereco?: {
    rua?: string;
    numero?: string;
    cidade?: string;
    uf?: string;
  };
}
