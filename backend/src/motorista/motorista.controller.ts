import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Put,
  Patch,
  Delete,
} from '@nestjs/common';
import { MotoristaService } from './motorista.service';
import { CreatemotoristaDto } from './dto/create-motorista.dto';
import { UpdateMotoristaDto } from './dto/update-motorista.dto';
import { Motorista } from './schemas/motorista.schema';

@Controller('motorista')
export class MotoristaController {
  constructor(private readonly motoristaService: MotoristaService) {}

  @Post()
  create(@Body() createMotoristaDto: CreatemotoristaDto) {
    return this.motoristaService.create(createMotoristaDto);
  }

  @Get()
  listar() {
    return this.motoristaService.findAll();
  }

  @Get(':id')
  buscarporid(@Param('id') id: string) {
    return this.motoristaService.findOne(id);
  }

  @Put(':id')
  updatePut(@Param('id') id: string, @Body() body: UpdateMotoristaDto) {
    return this.motoristaService.updatePut(id, body);
  }

  @Patch(':id')
  updatePatch(@Param('id') id: string, @Body() body: UpdateMotoristaDto) {
    return this.motoristaService.updatePatch(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.motoristaService.remove(id);
  }
}
