import { IsBoolean, IsDateString, IsEmail, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsIn(['motorista', 'passageiro'])
  perfil: 'motorista' | 'passageiro';

  @IsString() @IsNotEmpty() nome: string;
  @IsEmail() email: string;
  @IsString() @MinLength(8) senha: string;
  @IsDateString() nascimento: string;
  @IsString() @IsNotEmpty() telefone: string;

  @IsOptional() @IsString() cpf?: string;
  @IsOptional() @IsString() cnh?: string;
  @IsOptional() @IsString() placa?: string;
  @IsOptional() @IsString() modelo?: string;
  @IsOptional() @IsNumber() ano?: number;
  @IsOptional() @IsBoolean() ArCondicionado?: boolean;
  @IsOptional() endereco?: { rua?: string; numero?: string; cidade?: string; uf?: string };
}

export class LoginDto {
  @IsEmail() email: string;
  @IsString() @IsNotEmpty() senha: string;
}
