import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsInt,
  IsPositive,
  IsDateString,
} from 'class-validator';
import { PRIORITY } from '../enums';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;
  @IsOptional()
  @IsEnum(PRIORITY)
  priority?: PRIORITY;
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsInt()
  @IsPositive()
  projectId: number;
  @IsOptional()
  @IsInt()
  @IsPositive()
  assignedToId?: number;
}
