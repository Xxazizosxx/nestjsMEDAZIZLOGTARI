import { IsString, IsNotEmpty, IsNumber, Min, Max, IsIn } from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty({ message: 'Le nom complet est obligatoire' })
  fullName : string;

  @IsNumber()
  @IsIn([1, 2, 3], { message: 'Le rank doit être 1, 2 ou 3' })
  rank: number;

  @IsNumber()
  @Min(0)
  salary: number;
}