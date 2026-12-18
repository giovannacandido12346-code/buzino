import { IsMongoId, IsNotEmpty } from 'class-validator';
export class CreateReservaDto {
  @IsMongoId() @IsNotEmpty() viagemId: string;
}
