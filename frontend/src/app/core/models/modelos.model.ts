export type StatusCarona = 'Pendente' | 'Confirmada' | 'Recusada';

/** Contrato HTTP: mantém os mesmos nomes do documento Viagens no NestJS. */
export interface Viagem {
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
  /** Campo temporário de apresentação para a reserva local. Não pertence à viagem persistida. */
  statusReserva?: StatusCarona;
}

/** Alias mantido para reduzir alterações em componentes já existentes. */
export type Opcoes = Viagem;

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
