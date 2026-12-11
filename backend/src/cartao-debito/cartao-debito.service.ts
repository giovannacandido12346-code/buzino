import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCartaoDebitoDto } from './dto/create-cartao-debito.dto';

export interface CartaoDebito {
  id_cartao: number;
  id_passageiro: number;
  titular: string;
  numero_cartao: string;
  validade: string;
  CVV: string;
}

@Injectable()
export class CartaoDebitoService {
  private cartoes: CartaoDebito[] = [];
  private proximoId = 1;

  criar(dto: CreateCartaoDebitoDto): CartaoDebito {
    const novoCartao: CartaoDebito = {
      id_cartao: this.proximoId++,
      id_passageiro: Number(dto.id_passageiro),
      titular: dto.titular.trim().toUpperCase(),
      numero_cartao: dto.numero_cartao.replace(/\D/g, ''),
      validade: dto.validade,
      CVV: dto.CVV.replace(/\D/g, ''),
    };

    this.cartoes.push(novoCartao);
    return novoCartao;
  }

  listarPorPassageiro(idPassageiro: number): CartaoDebito[] {
    return this.cartoes.filter((c) => c.id_passageiro === idPassageiro);
  }

  buscarPorId(idCartao: number): CartaoDebito {
    const cartao = this.cartoes.find((c) => c.id_cartao === idCartao);
    if (!cartao) {
      throw new NotFoundException(`Cartão #${idCartao} não encontrado.`);
    }
    return cartao;
  }

  remover(idCartao: number): { removido: boolean } {
    const existe = this.cartoes.some((c) => c.id_cartao === idCartao);
    if (!existe) {
      throw new NotFoundException(`Cartão #${idCartao} não encontrado.`);
    }
    this.cartoes = this.cartoes.filter((c) => c.id_cartao !== idCartao);
    return { removido: true };
  }
}