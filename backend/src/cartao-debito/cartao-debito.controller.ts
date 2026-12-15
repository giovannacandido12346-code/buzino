import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CartaoDebitoService } from './cartao-debito.service';
import { CreateCartaoDebitoDto } from './dto/create-cartao-debito.dto';

@Controller('cartao-debito')
export class CartaoDebitoController {
  constructor(private readonly cartaoDebitoService: CartaoDebitoService) {}

  @Post()
  criar(@Body() dto: CreateCartaoDebitoDto) {
    return this.cartaoDebitoService.criar(dto);
  }

  @Get('passageiro/:idPassageiro')
  listarPorPassageiro(@Param('idPassageiro', ParseIntPipe) idPassageiro: number) {
    return this.cartaoDebitoService.listarPorPassageiro(idPassageiro);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.cartaoDebitoService.buscarPorId(id);
  }

  @Delete(':id')
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.cartaoDebitoService.remover(id);
  }
}