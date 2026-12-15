export class CreateCartaoDebitoDto {
  id_passageiro: number;
  titular: string;
  numero_cartao: string;
  validade: string; // ex: '2029-08-01' ou '08/29'
  CVV: string;
}