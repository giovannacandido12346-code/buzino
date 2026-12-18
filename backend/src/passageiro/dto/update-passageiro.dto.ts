import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreatePassageiroDto } from './create-passageiro.dto';

export class UpdatePassageiroDto extends PartialType(OmitType(CreatePassageiroDto, ['senha'] as const)) {}
