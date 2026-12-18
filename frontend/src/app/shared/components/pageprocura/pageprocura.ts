import { Component } from '@angular/core';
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
  caronasEncontradas: Opcoes[] = [];
  buscaRealizada: boolean = false;

  constructor(
    private opcoesService: OpcoesService,
    private router: Router,
  ) {}

  onBuscar(filtros: ProcurarViagem): void {
    this.opcoesService.buscarCaronas(filtros).subscribe({
      next: (resultado) => {
        this.caronasEncontradas = resultado;
        this.buscaRealizada = true;
      },

      error: (erro) => {
        console.error('Erro ao buscar viagens:', erro);

        this.caronasEncontradas = [];
        this.buscaRealizada = true;
      },
    });
  }

  onReservar(opcoes: Opcoes): void {
    this.opcoesService.reservarCarona(opcoes);
    alert(`Carona de ${opcoes.nome} reservada com sucesso!`);
  }

  onConversar(opcoes: Opcoes): void {
    this.router.navigate(['/chatbuzino'], {
      state: { carona: opcoes },
    });
  }
}
