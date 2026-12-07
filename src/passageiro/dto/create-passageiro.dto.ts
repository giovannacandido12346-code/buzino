import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreatePassageiroDto {
@IsString()
@IsNotEmpty()
cpf: string;

@IsString()
@IsNotEmpty()
nome: string;

@IsNumber()
@Min(16) 
nascimento: Date;   
}

