import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'horarioc' })
export class HorariocPipe implements PipeTransform {
  transform(horarioPartida: string, duracao: number | string): string {
    if (!horarioPartida || duracao === undefined || duracao === null) return '';
    const minutosDuracao = typeof duracao === 'number' ? duracao : Number.parseInt(duracao, 10);
    if (!Number.isFinite(minutosDuracao) || minutosDuracao < 0) return '';
    const [horas, minutos] = horarioPartida.split(':').map(Number);
    if (!Number.isFinite(horas) || !Number.isFinite(minutos)) return '';
    const total = horas * 60 + minutos + minutosDuracao;
    return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  }
}
