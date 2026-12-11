import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTransacaoDto } from './dto/create-transacao.dto';

export interface Transacao {
  id_transacao: number;
  id_cartao: number;
  id_passageiro: number;
  id_minhaviagem: number;
  hora_pagamento: string;
  contribuicaopass: number;
  detalhes: string;
}

@Injectable()
export class TransacoesService {
  private transacoes: Transacao[] = [];
  private proximoId = 1;

  criar(dto: CreateTransacaoDto): Transacao {
    const novaTransacao: Transacao = {
      id_transacao: this.proximoId++,
      id_cartao: Number(dto.id_cartao),
      id_passageiro: Number(dto.id_passageiro),
      id_minhaviagem: Number(dto.id_minhaviagem),
      hora_pagamento: dto.hora_pagamento ?? new Date().toISOString(),
      contribuicaopass: Number(dto.contribuicaopass),
      detalhes: dto.detalhes.trim(),
    };

    this.transacoes.push(novaTransacao);
    return novaTransacao;
  }

  listarTodas(): Transacao[] {
    return this.transacoes;
  }

  listarPorPassageiro(idPassageiro: number): Transacao[] {
    return this.transacoes.filter((t) => t.id_passageiro === idPassageiro);
  }

  listarPorViagem(idMinhaViagem: number): Transacao[] {
    return this.transacoes.filter((t) => t.id_minhaviagem === idMinhaViagem);
  }

  buscarPorId(idTransacao: number): Transacao {
    const transacao = this.transacoes.find((t) => t.id_transacao === idTransacao);
    if (!transacao) {
      throw new NotFoundException(`Transação #${idTransacao} não encontrada.`);
    }
    return transacao;
  }
}