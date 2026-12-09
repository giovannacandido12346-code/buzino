import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { TransacoesService } from './transacoes.service';
import { CreateTransacaoDto } from './dto/create-transacao.dto';

@Controller('transacoes')
export class TransacoesController {
  constructor(private readonly transacoesService: TransacoesService) {}

  @Post()
  criar(@Body() dto: CreateTransacaoDto) {
    return this.transacoesService.criar(dto);
  }

  @Get()
  listarTodas() {
    return this.transacoesService.listarTodas();
  }

  @Get('passageiro/:idPassageiro')
  listarPorPassageiro(
    @Param('idPassageiro', ParseIntPipe) idPassageiro: number,
  ) {
    return this.transacoesService.listarPorPassageiro(idPassageiro);
  }

  @Get('viagem/:idMinhaViagem')
  listarPorViagem(
    @Param('idMinhaViagem', ParseIntPipe) idMinhaViagem: number,
  ) {
    return this.transacoesService.listarPorViagem(idMinhaViagem);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.transacoesService.buscarPorId(id);
  }
}