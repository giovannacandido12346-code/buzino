import { Module } from '@nestjs/common';
import { CartaoDebitoController } from './cartao-debito.controller';
import { CartaoDebitoService } from './cartao-debito.service';

@Module({
  controllers: [CartaoDebitoController],
  providers: [CartaoDebitoService],
  exports: [CartaoDebitoService],
})
export class CartaoDebitoModule {}