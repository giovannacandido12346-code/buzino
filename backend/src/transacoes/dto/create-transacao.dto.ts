export class CreateTransacaoDto {
  id_cartao: number;
  id_passageiro: number;
  id_minhaviagem: number;
  contribuicaopass: number;
  detalhes: string;
  hora_pagamento?: string; // opcional: se não vier, o service preenche com a hora atual
}