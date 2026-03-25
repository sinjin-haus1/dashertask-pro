import { Resolver, Query } from '@nestjs/graphql';
import { TasksService, Task } from './tasks.service';

@Resolver(() => Task)
export class TasksResolver {
  constructor(private tasksService: TasksService) {}

  @Query(() => [Task])
  tasks() {
    return this.tasksService.findAll();
  }

  @Query(() => [Task])
  trendingTasks() {
    return this.tasksService.findTrending();
  }
}
