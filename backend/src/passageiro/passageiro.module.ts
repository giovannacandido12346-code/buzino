import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PassageiroController } from './passageiro.controller';
import { PassageiroService } from './passageiro.service';
import { Passageiro, PassageiroSchema } from './schemas/passageiro.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Passageiro.name, schema: PassageiroSchema },
    ]),
  ],
  controllers: [PassageiroController],
  providers: [PassageiroService],
})
export class PassageiroModule {}