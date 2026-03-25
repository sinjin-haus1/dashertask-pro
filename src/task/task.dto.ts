import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsOptional, IsEnum, IsBoolean, Min } from 'class-validator';
import { DemandLevel } from './task.schema';

@InputType()
export class CreateTaskInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field()
  @IsNotEmpty()
  description: string;

  @Field()
  @IsNotEmpty()
  category: string;

  @Field()
  @IsNotEmpty()
  platform: string;

  @Field(() => DemandLevel)
  @IsEnum(DemandLevel)
  demand: DemandLevel;

  @Field()
  @IsNumber()
  @Min(0)
  estimatedPay: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  trending?: boolean;
}

@InputType()
export class UpdateTaskInput {
  @Field({ nullable: true })
  @IsOptional()
  title?: string;

  @Field({ nullable: true })
  @IsOptional()
  description?: string;

  @Field({ nullable: true })
  @IsOptional()
  category?: string;

  @Field({ nullable: true })
  @IsOptional()
  platform?: string;

  @Field(() => DemandLevel, { nullable: true })
  @IsOptional()
  @IsEnum(DemandLevel)
  demand?: DemandLevel;

  @Field({ nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  estimatedPay?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  trending?: boolean;
}

@InputType()
export class TaskFilterInput {
  @Field({ nullable: true })
  @IsOptional()
  category?: string;

  @Field({ nullable: true })
  @IsOptional()
  platform?: string;

  @Field(() => DemandLevel, { nullable: true })
  @IsOptional()
  @IsEnum(DemandLevel)
  demand?: DemandLevel;

  @Field({ nullable: true })
  @IsOptional()
  sortBy?: string;

  @Field({ nullable: true })
  @IsOptional()
  sortOrder?: 'asc' | 'desc';
}
