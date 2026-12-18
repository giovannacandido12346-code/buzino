import { Inject, Injectable, PLATFORM_ID, signal, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Usuario } from '../models/modelos.model';

export type PerfilUsuario = 'motorista' | 'passageiro';
export interface SessaoAuth {
  access_token: string;
  token_type: 'Bearer';
  expires_in: number;
  usuario: { sub: string; nome: string; email: string; perfil: PerfilUsuario };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/auth';
  private readonly TOKEN_KEY = 'buzino-access-token';
  private readonly USER_KEY = 'buzino-usuario';
  private readonly browser: boolean;
  private readonly usuarioAtual = signal<Usuario | null>(null);
  readonly loginModalAberto = signal(false);

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.browser = isPlatformBrowser(platformId);
    if (this.browser) {
      const rawUser = localStorage.getItem(this.USER_KEY);
      const token = localStorage.getItem(this.TOKEN_KEY);
      if (rawUser && token && this.tokenValido(token)) {
        try { this.usuarioAtual.set(JSON.parse(rawUser) as Usuario); }
        catch { this.limparSessao(); }
      } else if (token || rawUser) {
        this.limparSessao();
      }
    }
  }

  cadastrar(dados: Record<string, unknown>): Observable<SessaoAuth> {
    return this.http.post<SessaoAuth>(`${this.apiUrl}/register`, dados).pipe(tap(sessao => this.salvarSessao(sessao)));
  }

  login(email: string, senha: string): Observable<SessaoAuth> {
    return this.http.post<SessaoAuth>(`${this.apiUrl}/login`, { email, senha }).pipe(tap(sessao => this.salvarSessao(sessao)));
  }

  private salvarSessao(sessao: SessaoAuth): void {
    const usuario: Usuario = {
      id: sessao.usuario.sub,
      nome: sessao.usuario.nome,
      email: sessao.usuario.email,
      perfil: sessao.usuario.perfil,
    };
    this.usuarioAtual.set(usuario);
    if (this.browser) {
      localStorage.setItem(this.TOKEN_KEY, sessao.access_token);
      localStorage.setItem(this.USER_KEY, JSON.stringify(usuario));
    }
  }

  carregarPerfil(): Observable<Record<string, unknown>> { return this.http.get<Record<string, unknown>>(`${this.apiUrl}/me`); }

  logout(): void {
    this.usuarioAtual.set(null);
    this.limparSessao();
  }

  private limparSessao(): void {
    if (this.browser) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
  }

  private tokenValido(token: string): boolean {
    try {
      const parte = token.split('.')[1];
      if (!parte) return false;
      const normalizada = parte.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(normalizada)) as { exp?: number };
      return !!payload.exp && payload.exp * 1000 > Date.now();
    } catch { return false; }
  }

  getToken(): string | null {
    if (!this.browser) return null;
    const token = localStorage.getItem(this.TOKEN_KEY);
    return token && this.tokenValido(token) ? token : null;
  }
  estaAutenticado(): boolean { return !!this.getToken() && this.usuarioAtual() !== null; }
  getUsuarioAtual(): Usuario | null { return this.usuarioAtual(); }
  abrirLogin(): void { this.loginModalAberto.set(true); }
  fecharLogin(): void { this.loginModalAberto.set(false); }
}
