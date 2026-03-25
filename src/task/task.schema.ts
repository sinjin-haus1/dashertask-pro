import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Field, ObjectType, ID, registerEnumType } from '@nestjs/graphql';

export enum DemandLevel {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

registerEnumType(DemandLevel, { name: 'DemandLevel' });

@ObjectType()
@Schema({ timestamps: true })
export class Task {
  @Field(() => ID, { name: 'id' })
  _id: string;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field()
  @Prop({ required: true })
  description: string;

  @Field()
  @Prop({ required: true })
  category: string;

  @Field()
  @Prop({ required: true })
  platform: string;

  @Field(() => DemandLevel)
  @Prop({ required: true, enum: DemandLevel, default: DemandLevel.MEDIUM })
  demand: DemandLevel;

  @Field()
  @Prop({ required: true })
  estimatedPay: number;

  @Field()
  @Prop({ default: false })
  trending: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export type TaskDocument = HydratedDocument<Task>;
export const TaskSchema = SchemaFactory.createForClass(Task);
