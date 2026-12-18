import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Put,
  Patch,
  Delete,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { MotoristaService } from './motorista.service';
import { CreatemotoristaDto } from './dto/create-motorista.dto';
import { UpdateMotoristaDto } from './dto/update-motorista.dto';
import { Motorista } from './schemas/motorista.schema';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/guards/roles.guard';
import { CurrentUser, type AuthenticatedUser } from '../auth/decorators/current-user.decorator';

@Controller('motorista')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('motorista')
export class MotoristaController {
  constructor(private readonly motoristaService: MotoristaService) {}

  @Post()
  async create(@Body() createMotoristaDto: CreatemotoristaDto) {
    const criado = await this.motoristaService.create(createMotoristaDto);
    // Remove a senha (hash) da resposta sem usar `delete`
    const { senha: _senha, ...resposta } = criado.toObject();
    return resposta;
  }

  @Get()
  async listar(@CurrentUser() user: AuthenticatedUser) {
    return [await this.motoristaService.findOne(user.sub)];
  }

  @Get(':id')
  buscarporid(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    if (id !== user.sub) throw new ForbiddenException('Você só pode consultar seu próprio perfil.');
    return this.motoristaService.findOne(id);
  }

  @Put(':id')
  updatePut(@Param('id') id: string, @Body() body: UpdateMotoristaDto, @CurrentUser() user: AuthenticatedUser) {
    if (id !== user.sub) throw new ForbiddenException('Você só pode alterar seu próprio perfil.');
    return this.motoristaService.updatePut(id, body);
  }

  @Patch(':id')
  updatePatch(@Param('id') id: string, @Body() body: UpdateMotoristaDto, @CurrentUser() user: AuthenticatedUser) {
    if (id !== user.sub) throw new ForbiddenException('Você só pode alterar seu próprio perfil.');
    return this.motoristaService.updatePatch(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    if (id !== user.sub) throw new ForbiddenException('Você só pode remover seu próprio perfil.');
    return this.motoristaService.remove(id);
  }
}
