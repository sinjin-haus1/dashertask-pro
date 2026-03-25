import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { TaskService } from './task.service';
import { Task, DemandLevel } from './task.schema';
import { CreateTaskInput, UpdateTaskInput, TaskFilterInput } from './task.dto';

@Resolver(() => Task)
export class TaskResolver {
  constructor(private taskService: TaskService) {}

  @Query(() => [Task])
  tasks(@Args('filters', { nullable: true }) filters?: TaskFilterInput) {
    return this.taskService.findAll(filters);
  }

  @Query(() => Task)
  task(@Args('id', { type: () => ID }) id: string) {
    return this.taskService.findOne(id);
  }

  @Query(() => [Task])
  trendingTasks() {
    return this.taskService.findTrending();
  }

  @Mutation(() => Task)
  createTask(@Args('input') input: CreateTaskInput) {
    return this.taskService.create(input);
  }

  @Mutation(() => Task)
  updateTask(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateTaskInput,
  ) {
    return this.taskService.update(id, input);
  }

  @Mutation(() => Boolean)
  deleteTask(@Args('id', { type: () => ID }) id: string) {
    return this.taskService.remove(id);
  }

  @Mutation(() => [Task])
  seedTasks() {
    const seeds: CreateTaskInput[] = [
      {
        title: 'Food Delivery - Last Mile',
        description: 'Complete deliveries that AI cannot handle due to complex access codes or instructions',
        category: 'Delivery',
        estimatedPay: 15,
        platform: 'DoorDash',
        demand: DemandLevel.HIGH,
        trending: true,
      },
      {
        title: 'Photo Verification',
        description: 'Verify product photos match listing descriptions for e-commerce',
        category: 'Quality Control',
        estimatedPay: 8,
        platform: 'Amazon',
        demand: DemandLevel.MEDIUM,
        trending: false,
      },
      {
        title: 'Route Optimization Feedback',
        description: 'Provide feedback on AI-generated delivery routes for logistics improvement',
        category: 'Logistics',
        estimatedPay: 12,
        platform: 'DoorDash',
        demand: DemandLevel.MEDIUM,
        trending: false,
      },
      {
        title: 'Receipt Transcription',
        description: 'Transcribe handwritten receipts into digital format for accounting firms',
        category: 'Data Entry',
        estimatedPay: 10,
        platform: 'Fiverr',
        demand: DemandLevel.HIGH,
        trending: false,
      },
      {
        title: 'Product Description Writing',
        description: 'Write compelling product descriptions for Shopify stores',
        category: 'Content Writing',
        estimatedPay: 20,
        platform: 'Upwork',
        demand: DemandLevel.MEDIUM,
        trending: false,
      },
      {
        title: 'Survey Response Collection',
        description: 'Complete market research surveys for consumer insights',
        category: 'Market Research',
        estimatedPay: 6,
        platform: 'Mechanical Turk',
        demand: DemandLevel.LOW,
        trending: false,
      },
      {
        title: 'App Store Review Moderation',
        description: 'Review and flag inappropriate app store reviews and comments',
        category: 'Content Moderation',
        estimatedPay: 14,
        platform: 'Various',
        demand: DemandLevel.HIGH,
        trending: true,
      },
      {
        title: 'Voice Recording - Accents',
        description: 'Record voice samples in various accents for AI training data',
        category: 'Data Collection',
        estimatedPay: 25,
        platform: 'Lionbridge',
        demand: DemandLevel.MEDIUM,
        trending: false,
      },
      {
        title: 'Handwriting Recognition Help',
        description: 'Help train ML models by labeling handwritten address images',
        category: 'AI Training',
        estimatedPay: 11,
        platform: 'Amazon',
        demand: DemandLevel.MEDIUM,
        trending: false,
      },
      {
        title: 'Local Business Data Cleanup',
        description: 'Verify and update business listing information across directories',
        category: 'Data Entry',
        estimatedPay: 9,
        platform: 'Fiverr',
        demand: DemandLevel.LOW,
        trending: false,
      },
    ];
    return this.taskService.seed(seeds);
  }
}
