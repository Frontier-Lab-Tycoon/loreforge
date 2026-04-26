import { NodeType, NodeStatus, Visibility } from '@prisma/client';
import {
  IsString,
  IsEnum,
  IsOptional,
  IsJSON,
  IsDate,
  IsNumber,
  IsBoolean,
} from 'class-validator';

export class CreateNodeDto {
  @IsEnum(NodeType)
  type: NodeType;

  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  content?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(NodeStatus)
  @IsOptional()
  status?: NodeStatus;

  @IsEnum(Visibility)
  @IsOptional()
  visibility?: Visibility;

  @IsString()
  @IsOptional()
  config?: string;

  @IsString()
  @IsOptional()
  difficulty?: string;

  @IsNumber()
  @IsOptional()
  estimatedDuration?: number;

  @IsString()
  @IsOptional()
  prerequisites?: string;

  @IsString()
  @IsOptional()
  learningOutcomes?: string;

  @IsString()
  @IsOptional()
  methodology?: string;

  @IsString()
  @IsOptional()
  parameters?: string;

  @IsString()
  @IsOptional()
  results?: string;

  @IsString()
  @IsOptional()
  medium?: string;

  @IsString()
  @IsOptional()
  context?: string;

  @IsString()
  @IsOptional()
  criteria?: string;

  @IsString()
  @IsOptional()
  options?: string;

  @IsString()
  @IsOptional()
  outcome?: string;

  @IsString()
  @IsOptional()
  domain?: string;

  @IsString()
  @IsOptional()
  tags?: string;

  @IsString()
  @IsOptional()
  questionText?: string;

  @IsString()
  @IsOptional()
  answerType?: string;

  @IsString()
  @IsOptional()
  correctAnswer?: string;

  @IsString()
  @IsOptional()
  explanation?: string;
}
