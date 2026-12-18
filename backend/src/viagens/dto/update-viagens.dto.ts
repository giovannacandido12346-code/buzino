import { PartialType } from '@nestjs/mapped-types';
import { CreateViagensDto } from './create-viagens.dto';

export class UpdateViagensDto extends PartialType(CreateViagensDto) {}
