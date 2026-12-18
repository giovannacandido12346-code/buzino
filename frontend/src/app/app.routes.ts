import { Routes } from '@angular/router';
import { Home } from './shared/components/home/home';
import { SuporteComponent } from './shared/components/suporte/suporte';
import { Pageprocura } from './shared/components/pageprocura/pageprocura';
import { Minhascaronas } from './shared/components/minhascaronas/minhascaronas';
import { Dashboard } from './shared/components/dashboard/dashboard';
import { Cadastro } from './shared/components/cadastro/cadastro';
import { authGuard, roleGuard } from './guards/auth.guard';
import { Login } from './shared/components/login/login';
import { Chatbuzino } from './shared/components/chatbuzino/chatbuzino';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Buzinô - Suas caronas simples e econômicas',
  },

  {
    path: 'login',
    component: Login,
    title: 'Buzinô - Login',
  },
  {
    path: 'cadastro',
    component: Cadastro,
    title: 'Buzinô - Cadastro',
  },
  {
    path: 'suporte',
    component: SuporteComponent,
    title: 'Buzinô - Central de Suporte',
  },
  {
    path: 'pageprocura',
    component: Pageprocura,
    canActivate: [authGuard],
    title: 'Buzinô - Encontrar Carona',
  },
  {
    path: 'dashboard/motorista',
    component: Dashboard,
    canActivate: [authGuard, roleGuard],
    data: { perfil: 'motorista' },
    title: 'Buzinô - Área do motorista',
  },
  {
    path: 'dashboard/passageiro',
    component: Dashboard,
    canActivate: [authGuard, roleGuard],
    data: { perfil: 'passageiro' },
    title: 'Buzinô - Área do passageiro',
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    title: 'Buzinô - Meus dados',
  },
  {
    path: 'minhas-caronas',
    component: Minhascaronas,
    canActivate: [authGuard, roleGuard],
    data: { perfil: 'passageiro' },
    title: 'Buzinô - Minhas caronas',
  },
  {
    path: 'chatbuzino',
    component: Chatbuzino,
    title: 'Buzinô - Chat',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
