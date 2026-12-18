import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { CreateViagensDto } from './dto/create-viagens.dto';
import { Viagens } from './schemas/viagens.schemas';
import { ViagensService } from './viagens.service';
import { UpdateViagensDto } from './dto/update-viagens.dto';
import { Query } from '@nestjs/common';
import { BuscarViagensDto } from './dto/buscar-viagens.dto';

@Controller('viagens')
export class ViagensController {
  constructor(private readonly viagensService: ViagensService) {}

  @Post() create(@Body() createViagensDto: CreateViagensDto) {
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
  updatePut(@Param('id') id: string, @Body() body: UpdateViagensDto) {
    return this.viagensService.updatePut(id, body);
  }

  @Patch(':id')
  updatePatch(@Param('id') id: string, @Body() body: UpdateViagensDto) {
    return this.viagensService.updatePatch(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.viagensService.remove(id);
  }
}
