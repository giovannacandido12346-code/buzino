import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreatemotoristaDto } from './create-motorista.dto';

export class UpdateMotoristaDto extends PartialType(OmitType(CreatemotoristaDto, ['senha'] as const)) {}
