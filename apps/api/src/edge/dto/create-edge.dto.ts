import { EdgeType } from '@prisma/client';
import { IsString, IsEnum, IsNumber, IsOptional } from 'class-validator';

export class CreateEdgeDto {
  @IsString()
  fromId: string;

  @IsString()
  toId: string;

  @IsEnum(EdgeType)
  type: EdgeType;

  @IsNumber()
  @IsOptional()
  weight?: number;
}
