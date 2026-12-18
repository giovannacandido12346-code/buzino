import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { CreateViagensDto } from './dto/create-viagens.dto';
import { Viagens } from './schemas/viagens.schemas';
import { ViagensService } from './viagens.service';
import { UpdateViagensDto } from './dto/update-viagens.dto';
import { Query } from '@nestjs/common';
import { BuscarViagensDto } from './dto/buscar-viagens.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles, RolesGuard } from '../auth/guards/roles.guard';
import { CurrentUser, type AuthenticatedUser } from '../auth/decorators/current-user.decorator';

@Controller('viagens')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ViagensController {
  constructor(private readonly viagensService: ViagensService) {}

  @Post()
  @Roles('motorista')
  create(@Body() createViagensDto: CreateViagensDto, @CurrentUser() user: AuthenticatedUser) {
    if (createViagensDto.id_motorista !== user.sub) throw new ForbiddenException('A viagem deve pertencer ao motorista autenticado.');
    return this.viagensService.create(createViagensDto);
  }

  @Get()
  findAll() {
    return this.viagensService.findAll();
  }

  @Get('buscar')
  buscarViagens(@Query() filtros: BuscarViagensDto) {
    return this.viagensService.buscarViagens(filtros);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.viagensService.findOne(id);
  }

  @Put(':id')
  @Roles('motorista')
  async updatePut(@Param('id') id: string, @Body() body: UpdateViagensDto, @CurrentUser() user: AuthenticatedUser) {
    const atual = await this.viagensService.findOne(id);
    if (atual.id_motorista !== user.sub) throw new ForbiddenException('Você só pode alterar suas próprias viagens.');
    const dados = { ...body };
    delete dados.id_motorista;
    return this.viagensService.updatePut(id, dados);
  }

  @Patch(':id')
  @Roles('motorista')
  async updatePatch(@Param('id') id: string, @Body() body: UpdateViagensDto, @CurrentUser() user: AuthenticatedUser) {
    const atual = await this.viagensService.findOne(id);
    if (atual.id_motorista !== user.sub) throw new ForbiddenException('Você só pode alterar suas próprias viagens.');
    const dados = { ...body };
    delete dados.id_motorista;
    return this.viagensService.updatePatch(id, dados);
  }

  @Delete(':id')
  @Roles('motorista')
  async remove(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    const atual = await this.viagensService.findOne(id);
    if (atual.id_motorista !== user.sub) throw new ForbiddenException('Você só pode remover suas próprias viagens.');
    return this.viagensService.remove(id);
  }
}
