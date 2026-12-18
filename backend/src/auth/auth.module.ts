import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Motorista, MotoristaSchema } from '../motorista/schemas/motorista.schema';
import { Passageiro, PassageiroSchema } from '../passageiro/schemas/passageiro.schema';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Motorista.name, schema: MotoristaSchema },
    { name: Passageiro.name, schema: PassageiroSchema },
  ])],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, RolesGuard],
  exports: [AuthService, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}
