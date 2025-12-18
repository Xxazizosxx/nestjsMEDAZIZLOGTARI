// create-vehicule.dto.ts
import { IsString, IsNumber, Min, IsBoolean } from 'class-validator';

export class CreateVehiculeDto {
  @IsString()
   Brand: string;
  @IsString()
   Model: string;
  @IsNumber()
  @Min(2000)
   Year: number; // 
  @IsNumber()
  @Min(0) 
  PricePerDay: number; // 
  @IsBoolean() 
  Available: boolean;
}