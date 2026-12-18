import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { OpcoesService } from '../../../core/services/opcoes.service';
import { Formsprocura } from '../formsprocura/formsprocura';
import { Cardcaronas } from '../cardcaronas/cardcaronas';
import { Opcoes, ProcurarViagem } from '../../../core/models/modelos.model';

@Component({
  imports: [Formsprocura, Cardcaronas],
  standalone: true,
  selector: 'app-pageprocura',
  styleUrl: './pageprocura.css',
  templateUrl: './pageprocura.html',
})
export class Pageprocura {
  // Signals: o app roda sem zone.js (zoneless), então o Angular só atualiza a tela
  // quando um signal muda. Propriedades comuns alteradas dentro do subscribe() não redesenham a view.
  readonly caronasEncontradas = signal<Opcoes[]>([]);
  readonly buscaRealizada = signal(false);
  readonly carregando = signal(false);

  constructor(
    private opcoesService: OpcoesService,
    private router: Router,
  ) {}

  onBuscar(filtros: ProcurarViagem): void {
    this.buscaRealizada.set(false);
    this.carregando.set(true);
    this.opcoesService.buscarCaronas(filtros).subscribe({
      next: (resultado) => {
        this.caronasEncontradas.set(resultado);
        this.buscaRealizada.set(true);
        this.carregando.set(false);
      },

      error: (erro) => {
        console.error('Erro ao buscar viagens:', erro);

        this.caronasEncontradas.set([]);
        this.buscaRealizada.set(true);
        this.carregando.set(false);
      },
    });
  }

  onReservar(opcoes: Opcoes): void {
    this.opcoesService.reservarCarona(opcoes).subscribe({
      next: () => alert(`Carona de ${opcoes.nome} reservada com sucesso!`),
      error: erro => alert(erro?.error?.message ?? 'Não foi possível reservar esta carona.'),
    });
  }

  onConversar(opcoes: Opcoes): void {
    this.router.navigate(['/chatbuzino'], {
      state: { carona: opcoes },
    });
  }
}
