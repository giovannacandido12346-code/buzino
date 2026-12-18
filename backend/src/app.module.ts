import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Connection } from 'mongoose';
import { AppController } from './app.controller';
import { PassageiroModule } from './passageiro/passageiro.module';
import { MotoristaModule } from './motorista/motorista.module';
import { CartaoDebitoModule } from './cartao-debito/cartao-debito.module';
import { TransacoesModule } from './transacoes/transacoes.module';
import { ViagensModule } from './viagens/viagens.module';
import { AuthModule } from './auth/auth.module';
import { ReservasModule } from './reservas/reservas.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.getOrThrow<string>('DB_URI'),
        dbName: config.getOrThrow<string>('DB_BANCO'),
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected', () => console.log(`MongoDB conectado: ${connection.name}`));
          connection.on('disconnected', () => console.warn('MongoDB desconectado'));
          connection.on('error', error => console.error('Erro MongoDB:', error.message));
          return connection;
        },
      }),
    }),
    AuthModule,
    ReservasModule,
    PassageiroModule,
    MotoristaModule,
    CartaoDebitoModule,
    TransacoesModule,
    ViagensModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
