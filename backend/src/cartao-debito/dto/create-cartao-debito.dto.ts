import { IsCreditCard, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateCartaoDebitoDto {
  @IsString()
  @IsNotEmpty()
  id_passageiro: string;

  @IsString()
  @IsNotEmpty()
  titular: string;

  @IsCreditCard()
  numero_cartao: string;

  @Matches(/^(0[1-9]|1[0-2])\/\d{2}$/)
  validade: string;

  @Matches(/^\d{3,4}$/)
  CVV: string;
}
