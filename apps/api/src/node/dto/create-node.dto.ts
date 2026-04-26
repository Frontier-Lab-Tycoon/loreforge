import {
  NodeType,
  NodeStatus,
  Visibility,
} from '@prisma/client';
import {
  IsString,
  IsEnum,
  IsOptional,
  IsBoolean,
  IsArray,
  IsDateString,
  IsNumber,
} from 'class-validator';

export class CreateNodeDto {
  @IsString()
  slug: string;

  @IsString()
  title: string;

  @IsEnum(NodeType)
  type: NodeType;

  @IsEnum(NodeStatus)
  @IsOptional()
  status?: NodeStatus;

  @IsEnum(Visibility)
  @IsOptional()
  visibility?: Visibility;

  @IsString()
  @IsOptional()
  summary?: string;

  @IsString()
  @IsOptional()
  content?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  authors?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsBoolean()
  @IsOptional()
  canonical?: boolean;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  sourceRefs?: string[];

  // Concept fields
  @IsString()
  @IsOptional()
  difficulty?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  prerequisites?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  learningObjectives?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  relatedPapers?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  keyInsights?: string[];

  // Experiment fields
  @IsString()
  @IsOptional()
  resultStatus?: string;

  @IsOptional()
  metrics?: any;

  @IsDateString()
  @IsOptional()
  experimentDate?: string;

  // Decision fields
  @IsString()
  @IsOptional()
  outcome?: string;

  @IsDateString()
  @IsOptional()
  decisionDate?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  participants?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  alternatives?: string[];

  @IsString()
  @IsOptional()
  impactLevel?: string;

  // Discussion fields
  @IsString()
  @IsOptional()
  statusDiscussion?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  participantsDiscussion?: string[];

  @IsDateString()
  @IsOptional()
  resolutionDate?: string;

  // Project fields
  @IsString()
  @IsOptional()
  projectStatus?: string;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  milestones?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  resources?: string[];

  // Path fields
  @IsString()
  @IsOptional()
  pathLevel?: string;

  @IsString()
  @IsOptional()
  estimatedDuration?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  requiredConcepts?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  completionCriteria?: string[];
}
