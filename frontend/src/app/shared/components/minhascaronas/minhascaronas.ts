import { Component } from '@angular/core';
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
export class Minhascaronas {

  constructor(
    public opcoesService: OpcoesService,
    private router: Router
  ) {}

  abrirChat(opcoes: Opcoes): void {
    this.router.navigate(['/chatbuzino']);
  }
}