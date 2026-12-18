import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Patch,
  Delete,
} from '@nestjs/common';
import { PassageiroService } from './passageiro.service';
import { CreatePassageiroDto } from './dto/create-passageiro.dto';
import { UpdatePassageiroDto } from './dto/update-passageiro.dto';

@Controller('passageiro')
export class PassageiroController {
  constructor(private readonly passageiroService: PassageiroService) {}

  @Get()
  async listar() {
    return this.passageiroService.listarTodos();
  }

  @Post()
  criar(@Body() dadosPassageiro: CreatePassageiroDto) {
    return this.passageiroService.criar(dadosPassageiro);
  }

  @Put(':id')
  updatePut(
    @Param('id') id: string,
    @Body() dadosPassageiro: UpdatePassageiroDto,
  ) {
    return this.passageiroService.updatePut(id, dadosPassageiro);
  }

  @Patch(':id')
  updatePatch(
    @Param('id') id: string,
    @Body() dadosPassageiro: UpdatePassageiroDto,
  ) {
    return this.passageiroService.updatePatch(id, dadosPassageiro);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.passageiroService.remove(id);
  }
}
