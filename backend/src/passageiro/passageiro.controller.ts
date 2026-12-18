import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Patch,
  Delete,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { PassageiroService } from './passageiro.service';
import { CreatePassageiroDto } from './dto/create-passageiro.dto';
import { UpdatePassageiroDto } from './dto/update-passageiro.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/guards/roles.guard';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../auth/decorators/current-user.decorator';

@Controller('passageiro')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('passageiro')
export class PassageiroController {
  constructor(private readonly passageiroService: PassageiroService) {}

  @Get()
  async listar(@CurrentUser() user: AuthenticatedUser) {
    return [await this.passageiroService.buscarPorId(user.sub)];
  }

  @Post()
  async criar(
    @Body() dadosPassageiro: CreatePassageiroDto,
  ): Promise<Record<string, unknown>> {
    const criado = await this.passageiroService.criar(dadosPassageiro);
    // Remove a senha (hash) da resposta sem usar `delete`
    const { senha: _senha, ...resposta } = criado.toObject();
    return resposta;
  }

  @Put(':id')
  updatePut(
    @Param('id') id: string,
    @Body() dadosPassageiro: UpdatePassageiroDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    if (id !== user.sub)
      throw new ForbiddenException('Você só pode alterar seu próprio perfil.');
    return this.passageiroService.updatePut(id, dadosPassageiro);
  }

  @Patch(':id')
  updatePatch(
    @Param('id') id: string,
    @Body() dadosPassageiro: UpdatePassageiroDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    if (id !== user.sub)
      throw new ForbiddenException('Você só pode alterar seu próprio perfil.');
    return this.passageiroService.updatePatch(id, dadosPassageiro);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    if (id !== user.sub)
      throw new ForbiddenException('Você só pode remover seu próprio perfil.');
    return this.passageiroService.remove(id);
  }
}
