import { Injectable } from '@nestjs/common';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  estimatedPay: number;
  platform: string;
  demand: 'high' | 'medium' | 'low';
  trending: boolean;
  createdAt: Date;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: '1',
      title: 'Food Delivery - Last Mile',
      description: 'Complete deliveries that AI cannot handle due to complex access codes or instructions',
      category: 'Delivery',
      estimatedPay: 15,
      platform: 'DoorDash',
      demand: 'high',
      trending: true,
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'Photo Verification',
      description: 'Verify product photos match listing descriptions for e-commerce',
      category: 'Quality Control',
      estimatedPay: 8,
      platform: 'Various',
      demand: 'medium',
      trending: false,
      createdAt: new Date(),
    },
    {
      id: '3',
      title: 'Route Optimization Feedback',
      description: 'Provide feedback on AI-generated delivery routes',
      category: 'Logistics',
      estimatedPay: 12,
      platform: 'DoorDash',
      demand: 'medium',
      trending: false,
      createdAt: new Date(),
    },
  ];

  findAll(): Task[] {
    return this.tasks;
  }

  findTrending(): Task[] {
    return this.tasks.filter(t => t.trending);
  }

  findByCategory(category: string): Task[] {
    return this.tasks.filter(t => t.category === category);
  }
}
