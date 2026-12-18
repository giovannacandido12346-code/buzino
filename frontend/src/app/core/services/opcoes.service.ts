import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Opcoes, ProcurarViagem } from '../models/modelos.model';

@Injectable({
  providedIn: 'root',
})
export class OpcoesService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/viagens';

  // Lista local de reservas do passageiro
  minhasCaronas = signal<Opcoes[]>([]);

  // Busca as viagens no backend
  buscarCaronas(filtros: ProcurarViagem): Observable<Opcoes[]> {
    let params = new HttpParams()
      .set('cidade_origem', filtros.partida)
      .set('cidade_destino', filtros.chegada);

    if (filtros.data) {
      params = params.set('data_partida', filtros.data);
    }

    return this.http.get<Opcoes[]>(`${this.apiUrl}/buscar`, { params });
  }

  // Adiciona uma carona à lista do passageiro
  reservarCarona(opcoes: Opcoes): void {
    const jaReservada = this.minhasCaronas().some((c) => c.id === opcoes.id);

    if (!jaReservada) {
      this.minhasCaronas.update((listaAtual) => [...listaAtual, opcoes]);
    }
  }
}
