import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser, type AuthenticatedUser } from './decorators/current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register') registrar(@Body() dto: RegisterDto) { return this.authService.registrar(dto); }
  @Post('login') entrar(@Body() dto: LoginDto) { return this.authService.entrar(dto); }
  @UseGuards(JwtAuthGuard)
  @Get('me') me(@CurrentUser() user: AuthenticatedUser) { return this.authService.perfilAtual(user); }
}
