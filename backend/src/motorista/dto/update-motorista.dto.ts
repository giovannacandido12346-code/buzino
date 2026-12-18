import { PartialType } from '@nestjs/mapped-types';
import { CreatemotoristaDto } from './create-motorista.dto';

export class UpdateMotoristaDto extends PartialType(CreatemotoristaDto) {}
