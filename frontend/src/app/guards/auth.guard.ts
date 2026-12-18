import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.estaAutenticado() ? true : router.createUrlTree(['/login']);
};

export const roleGuard: CanActivateFn = route => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const perfil = route.data['perfil'] as string | undefined;
  const usuario = auth.getUsuarioAtual();
  return usuario && (!perfil || usuario.perfil === perfil) ? true : router.createUrlTree(['/dashboard']);
};
