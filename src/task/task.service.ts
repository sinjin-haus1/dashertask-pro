import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './task.schema';
import { CreateTaskInput } from './task.dto';

@Injectable()
export class TaskService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(input: CreateTaskInput): Promise<TaskDocument> {
    const created = new this.taskModel(input);
    return created.save();
  }

  async findAll(filters?: {
    category?: string;
    platform?: string;
    demand?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<TaskDocument[]> {
    const query: Record<string, unknown> = {};

    if (filters?.category) query.category = filters.category;
    if (filters?.platform) query.platform = filters.platform;
    if (filters?.demand) query.demand = filters.demand;

    const sortField = filters?.sortBy || 'createdAt';
    const sortDir = filters?.sortOrder === 'asc' ? 1 : -1;

    return this.taskModel
      .find(query)
      .sort({ [sortField]: sortDir })
      .exec();
  }

  async findOne(id: string): Promise<TaskDocument> {
    const task = await this.taskModel.findById(id).exec();
    if (!task) throw new NotFoundException(`Task ${id} not found`);
    return task;
  }

  async update(id: string, input: Partial<CreateTaskInput>): Promise<TaskDocument> {
    const updated = await this.taskModel
      .findByIdAndUpdate(id, input, { new: true })
      .exec();
    if (!updated) throw new NotFoundException(`Task ${id} not found`);
    return updated;
  }

  async remove(id: string): Promise<boolean> {
    const result = await this.taskModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException(`Task ${id} not found`);
    return true;
  }

  async findTrending(): Promise<TaskDocument[]> {
    return this.taskModel.find({ trending: true }).sort({ createdAt: -1 }).exec();
  }

  async seed(initialTasks: CreateTaskInput[]): Promise<TaskDocument[]> {
    await this.taskModel.deleteMany({});
    return this.taskModel.insertMany(
      initialTasks.map(t => new this.taskModel(t)),
    );
  }
}
