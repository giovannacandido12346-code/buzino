import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { PassageiroModule } from './passageiro/passageiro.module';
import { MotoristaController } from './motorista/motorista.controller';
import { MotoristaModule } from './motorista/motorista.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://127.0.0.1:27017/Banco',
    ),
    PassageiroModule,
    MotoristaModule,
  ],
  controllers: [AppController, MotoristaController],
})
export class AppModule {}
