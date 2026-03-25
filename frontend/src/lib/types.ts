export enum DemandLevel {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  platform: string;
  demand: DemandLevel;
  estimatedPay: number;
  trending: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFilter {
  category?: string;
  platform?: string;
  demand?: DemandLevel;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
