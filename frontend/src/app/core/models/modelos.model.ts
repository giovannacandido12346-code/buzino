export type StatusCarona = 'Pendente' | 'Confirmada' | 'Recusada';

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
  statusReserva?: StatusCarona;
}
export type Opcoes = Viagem;
export interface ProcurarViagem { partida: string; chegada: string; data?: string; }
export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: 'motorista' | 'passageiro';
}
