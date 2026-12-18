import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Opcoes, ProcurarViagem } from '../models/modelos.model';

@Injectable({ providedIn: 'root' })
export class OpcoesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/viagens';
  private readonly reservasUrl = 'http://localhost:3000/reservas';
  readonly minhasCaronas = signal<Opcoes[]>([]);

  buscarCaronas(filtros: ProcurarViagem): Observable<Opcoes[]> {
    let params = new HttpParams().set('cidade_origem', filtros.partida.trim()).set('cidade_destino', filtros.chegada.trim());
    if (filtros.data) params = params.set('data_partida', filtros.data);
    return this.http.get<Opcoes[]>(`${this.apiUrl}/buscar`, { params });
  }

  reservarCarona(viagem: Opcoes): Observable<unknown> {
    return this.http.post(this.reservasUrl, { viagemId: viagem._id });
  }

  carregarMinhasCaronas(): Observable<Opcoes[]> {
    return this.http.get<Opcoes[]>(`${this.reservasUrl}/minhas`);
  }
}
