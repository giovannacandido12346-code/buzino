import { Component } from '@angular/core';

// Define a estrutura de cada mensagem
interface Mensagem {
  texto: string;
  tipo: 'sent' | 'received';
  horario: string;
}

@Component({
  selector: 'app-chatbuzino',
  templateUrl: './chatbuzino.html',
  styleUrl: './chatbuzino.css',
})

export class Chatbuzino {

  // Lista de mensagens da conversa
  mensagens: Mensagem[] = [
    {
      texto: 'Olá! Tudo bem? Vamos combinar o ponto de encontro?',
      tipo: 'received',
      horario: '10:30'
    },
    {
      texto: 'Olá! Tudo sim. Onde você pretende me encontrar?',
      tipo: 'sent',
      horario: '10:32'
    }
  ];

  // Som de mensagem enviada
  private tocarSomMensagem(): void {
    try {
      const contexto = new AudioContext();
      const oscilador = contexto.createOscillator();
      const volume = contexto.createGain();

      oscilador.type = 'sine';

      oscilador.frequency.setValueAtTime(880, contexto.currentTime);
      oscilador.frequency.exponentialRampToValueAtTime(
        1100,
        contexto.currentTime + 0.12
      );

      volume.gain.setValueAtTime(0.08, contexto.currentTime);
      volume.gain.exponentialRampToValueAtTime(
        0.001,
        contexto.currentTime + 0.18
      );

      oscilador.connect(volume);
      volume.connect(contexto.destination);

      oscilador.start();
      oscilador.stop(contexto.currentTime + 0.18);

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

  // Função para enviar mensagens
  enviarMensagem(texto: string): void {

    if (!texto.trim()) {
      return;
    }

    const novaMensagem: Mensagem = {
      texto: texto.trim(),
      tipo: 'sent',
      horario: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    this.mensagens.push(novaMensagem);

    // Reproduz o som após enviar a mensagem
    this.tocarSomMensagem();
  }

  // Função para respostas rápidas
  respostaRapida(texto: string): void {
    this.enviarMensagem(texto);
  }

}