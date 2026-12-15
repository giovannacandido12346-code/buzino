import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { PassageiroModule } from './passageiro/passageiro.module';
import { MotoristaModule } from './motorista/motorista.module';
import { CartaoDebitoModule } from './cartao-debito/cartao-debito.module';
import { TransacoesModule } from './transacoes/transacoes.module';
import { ConfigModule, ConfigService } from '@nestjs/config';




@Module({

  //alteração sugerida, aplicação lê o endereço do banco pelo arquivo .env
  
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI'),
      }),
    }),
  ],

    //Original, antes da alteração.
  /*imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/Banco'),
    PassageiroModule,
    MotoristaModule,
    CartaoDebitoModule,
    TransacoesModule,
  ],
  controllers: [AppController],
*/
})
export class AppModule {}
