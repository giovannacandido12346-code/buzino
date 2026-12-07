
import { Controller, Get } from '@nestjs/common';
import { PassageiroService } from './passageiro.service';

@Controller('passageiro')
export class PassageiroController {

  constructor(
    private readonly passageiroService: PassageiroService,
  ) {}

  @Get()
  listarTodos() {
    return this.passageiroService.listarTodos();
  }

}
