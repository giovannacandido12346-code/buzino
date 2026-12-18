import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { Opcoes } from '../../../core/models/modelos.model';
import { HorariocPipe } from '../../../pipes/horarioc-pipe';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  imports: [CommonModule, HorariocPipe],
  selector: 'app-cardcaronas',
  styleUrl: './cardcaronas.css',
  templateUrl: './cardcaronas.html',
})
export class Cardcaronas {
  private readonly authService = inject(AuthService);
  get podeReservar(): boolean { return this.authService.getUsuarioAtual()?.perfil === 'passageiro'; }
  @Input({ required: true }) opcoes!: Opcoes;
  @Input() modoVisualizacao: boolean = false;

  @Output() reservar = new EventEmitter<Opcoes>();
  @Output() conversar = new EventEmitter<Opcoes>();

  exibirModalSucesso: boolean = false;

  // Efeito sonoro dos botões
  private tocarSom(): void {
    try {
      const contexto = new AudioContext();
      const oscilador = contexto.createOscillator();
      const volume = contexto.createGain();

      oscilador.type = 'sine';
      oscilador.frequency.setValueAtTime(650, contexto.currentTime);

      volume.gain.setValueAtTime(0.08, contexto.currentTime);
      volume.gain.exponentialRampToValueAtTime(
        0.001,
        contexto.currentTime + 0.15
      );

      oscilador.connect(volume);
      volume.connect(contexto.destination);

      oscilador.start();
      oscilador.stop(contexto.currentTime + 0.15);

      oscilador.onended = () => {
        contexto.close();
      };

      if (contexto.state === 'suspended') {
        void contexto.resume();
      }

    } catch (erro) {
      console.warn('Não foi possível reproduzir o som:', erro);
    }
  }

  onReservar(): void {
    this.tocarSom();
    this.reservar.emit(this.opcoes);
  }

  onConversar(): void {
    this.tocarSom();
    this.conversar.emit(this.opcoes);
  }

  fecharModal(): void {
    this.exibirModalSucesso = false;
  }
}