import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  usuario = this.authService.getUsuarioAtual();
  dadosPerfil = signal<any>(null);

  ngOnInit(): void {
    this.authService.carregarPerfil().subscribe({
      next: dados => this.dadosPerfil.set(dados),
      error: erro => console.error('Não foi possível carregar o perfil:', erro),
    });
  }

  idioma = 'Português';

  sair(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  voltarHome(): void {
    this.router.navigate(['/']);
  }

  menuSelecionado = signal('Perfil');

  selecionarMenu(menu: string): void {
    this.menuSelecionado.set(menu);
  }
}
