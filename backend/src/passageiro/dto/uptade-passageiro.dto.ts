import { IsNotEmpty, IsString } from "class-validator";
import { PartialType } from "@nestjs/mapped-types";
import { CreatePassageiroDto } from "./create-passageiro.dto";

export class updatePassageiroDto extends PartialType (CreatePassageiroDto){
  @IsString()
  @IsNotEmpty()
  cpf: string;
}