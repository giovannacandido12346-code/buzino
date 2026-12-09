import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { PassageiroModule } from './passageiro/passageiro.module';
import { MotoristaController } from './motorista/motorista.controller';
import { MotoristaModule } from './motorista/motorista.module';
import { CartaoDebitoModule } from './cartao-debito/cartao-debito.module';
import { TransacoesModule } from './transacoes/transacoes.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/Banco'),
    PassageiroModule,
    MotoristaModule,
    CartaoDebitoModule,
    TransacoesModule,
  ],
  controllers: [AppController, MotoristaController],
})
export class AppModule {}
