import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/guards/roles.guard';
import { CurrentUser, type AuthenticatedUser } from '../auth/decorators/current-user.decorator';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { ReservasService } from './reservas.service';

@Controller('reservas')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('passageiro')
export class ReservasController {
  constructor(private readonly service: ReservasService) {}
  @Post() criar(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateReservaDto) { return this.service.criar(user, dto); }
  @Get('minhas') minhas(@CurrentUser() user: AuthenticatedUser) { return this.service.minhas(user); }
}
