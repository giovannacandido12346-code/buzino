import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { PassageiroModule } from './passageiro/passageiro.module';
import { MotoristaModule } from './motorista/motorista.module';
import { CartaoDebitoModule } from './cartao-debito/cartao-debito.module';
import { TransacoesModule } from './transacoes/transacoes.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Connection } from 'mongoose';
import { ViagensModule } from './viagens/viagens.module';




@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
     MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: `${config.get<string>('DB_URI')}`,
        dbName: `${config.get<string>('DB_BANCO')}`,
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected', () => {
            console.log('Banco conectado');
          });
        }
      })
    }),
    PassageiroModule,
    MotoristaModule,
    CartaoDebitoModule,
    TransacoesModule,
    ViagensModule,
  ],
  controllers: [AppController],

})
export class AppModule {}
