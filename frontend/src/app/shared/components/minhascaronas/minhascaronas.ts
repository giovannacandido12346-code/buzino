import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { OpcoesService } from '../../../core/services/opcoes.service';
import { Opcoes } from '../../../core/models/modelos.model';
import { Cardcaronas } from '../cardcaronas/cardcaronas';

@Component({
  imports: [Cardcaronas, RouterLink],
  standalone: true,
  selector: 'app-minhascaronas',
  styleUrl: './minhascaronas.css',
  templateUrl: './minhascaronas.html',
})
export class Minhascaronas implements OnInit {

  constructor(
    public opcoesService: OpcoesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.opcoesService.carregarMinhasCaronas().subscribe({
      next: caronas => this.opcoesService.minhasCaronas.set(caronas),
      error: erro => console.error('Erro ao carregar reservas:', erro),
    });
  }

  abrirChat(opcoes: Opcoes): void {
    this.router.navigate(['/chatbuzino']);
  }
}