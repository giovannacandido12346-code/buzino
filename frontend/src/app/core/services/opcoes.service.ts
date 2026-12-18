import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Opcoes, ProcurarViagem, ViagemApi } from '../models/modelos.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OpcoesService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/viagens';

  // Lista local de reservas do passageiro
  minhasCaronas = signal<Opcoes[]>([]);

  private adaptarViagem(viagem: ViagemApi): Opcoes {
    return {
      id: viagem._id,
      nome: viagem.nome,
      carro: viagem.modelo_carro,
      placa: viagem.placa,

      horariop: viagem.horario_partida,

      duracao: Number.parseInt(viagem.duracao, 10),

      data: viagem.data_partida ? viagem.data_partida.slice(0, 10) : '',

      partida: viagem.origem,
      chegada: viagem.destino,

      climatizacao: viagem.ar_condicionado ? 'Ar-condicionado' : 'Sem ar-condicionado',
    };
  }

  buscarCaronas(filtros: ProcurarViagem): Observable<Opcoes[]> {
    let params = new HttpParams()
      .set('cidade_origem', filtros.partida)
      .set('cidade_destino', filtros.chegada);

    if (filtros.data) {
      params = params.set('data_partida', filtros.data);
    }

    return this.http
      .get<ViagemApi[]>(`${this.apiUrl}/buscar`, { params })
      .pipe(map((viagens) => viagens.map((viagem) => this.adaptarViagem(viagem))));
  }

  // Adiciona uma carona à lista do passageiro
  reservarCarona(opcoes: Opcoes): void {
    const jaReservada = this.minhasCaronas().some((c) => c.id === opcoes.id);

    if (!jaReservada) {
      this.minhasCaronas.update((listaAtual) => [...listaAtual, opcoes]);
    }
  }
}
