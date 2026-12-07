
import { Controller, Get, Post, Body } from '@nestjs/common';
import { PassageiroService } from './passageiro.service';
import { CreatePassageiroDto } from './dto/create-passageiro.dto';

@Controller('passageiro')
export class PassageiroController {
  constructor(private readonly passageiroService: PassageiroService) {}

  @Get()
  async listar() {
    return this.passageiroService.listarTodos();
  }

  @Post()
  async criar(@Body() createPassageiroDto: CreatePassageiroDto) {
    return this.passageiroService.criar(createPassageiroDto);
  }
}