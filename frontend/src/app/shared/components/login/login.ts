import { Component, EventEmitter, Output, inject } from '@angular/core';
import { RecuperacaoSenha } from '../recuperacao-senha/recuperacao-senha';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login', standalone: true,
  imports: [ReactiveFormsModule, RouterLink, RecuperacaoSenha],
  templateUrl: './login.html', styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  erroLogin = '';
  enviando = false;
  @Output() fechar = new EventEmitter<void>();

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });

  logar(): void {
    if (this.loginForm.invalid || this.enviando) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.enviando = true;
    const { email, senha } = this.loginForm.getRawValue();
    this.authService.login(email, senha).subscribe({
      next: sessao => {
        this.enviando = false;
        this.erroLogin = '';
        this.fechar.emit();
        this.authService.fecharLogin();
        this.router.navigate([sessao.usuario.perfil === 'motorista' ? '/dashboard/motorista' : '/dashboard/passageiro']);
      },
      error: erro => {
        this.enviando = false;
        this.erroLogin = erro?.error?.message ?? 'E-mail ou senha incorretos.';
      }
    });
  }

  fecharLogin(): void { this.fechar.emit(); this.authService.fecharLogin(); }
  voltar(): void { this.fecharLogin(); if (this.router.url.startsWith('/login')) this.router.navigate(['/']); }
  get email() { return this.loginForm.controls.email; }
  get senha() { return this.loginForm.controls.senha; }
  recuperacaoAberta = false;
  abrirRecuperacao(): void { this.recuperacaoAberta = true; }
  fecharRecuperacao(): void { this.recuperacaoAberta = false; }
}
