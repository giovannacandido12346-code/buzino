import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Opcoes, ProcurarViagem } from '../models/modelos.model';

@Injectable({ providedIn: 'root' })
export class OpcoesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/viagens';

  // Estado temporário de interface. A persistência das reservas será implementada no módulo próprio.
  readonly minhasCaronas = signal<Opcoes[]>([]);

  buscarCaronas(filtros: ProcurarViagem): Observable<Opcoes[]> {
    let params = new HttpParams()
      .set('cidade_origem', filtros.partida.trim())
      .set('cidade_destino', filtros.chegada.trim());

    if (filtros.data) params = params.set('data_partida', filtros.data);

    // A resposta HTTP já segue o contrato Viagem. Nenhum adaptador é necessário.
    return this.http.get<Opcoes[]>(`${this.apiUrl}/buscar`, { params });
  }

  reservarCarona(viagem: Opcoes): void {
    const jaReservada = this.minhasCaronas().some(c => c._id === viagem._id);
    if (!jaReservada) {
      this.minhasCaronas.update(lista => [...lista, { ...viagem, statusReserva: 'Pendente' }]);
    }
  }
}
