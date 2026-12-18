export type StatusCarona = 'Pendente' | 'Confirmada' | 'Recusada';

export interface Opcoes {
  id: string;
  nome: string;
  carro: string;
  placa: string;
  avaliacao?: number;
  horariop: string;
  duracao: number;
  data: string;
  partida: string;
  chegada: string;
  climatizacao: string;
  confirmacao?: StatusCarona;
}

export interface ViagemApi {
  _id: string;
  id_motorista: string;
  nome: string;
  placa: string;
  modelo_carro: string;
  ano_carro: string;
  ar_condicionado: boolean;
  origem: string;
  destino: string;
  data_partida: string;
  horario_partida: string;
  duracao: string;
  contribuicaopass: number;
}
export interface ProcurarViagem {
  partida: string;
  chegada: string;
  data?: string;
}

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
  idade: number;
}
