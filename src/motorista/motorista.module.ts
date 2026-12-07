import { Module } from '@nestjs/common';
import { MotoristaService } from './motorista.service';

@Module({
  providers: [MotoristaService]
})
export class MotoristaModule {}
