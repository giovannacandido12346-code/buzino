
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PassageiroService } from './passageiro.service';
import { PassageiroController } from './passageiro.controller';

import {
  Passageiro,
  PassageiroSchema,
} from './schemas/passageiro.schema';
import { PassageiroController } from './passageiro.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Passageiro.name,
        schema: PassageiroSchema,
      },
    ]),
  ],
  controllers: [PassageiroController],
  providers: [PassageiroService],
  exports: [PassageiroService],
})
export class PassageiroModule {}
