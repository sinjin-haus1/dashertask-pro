import { gql } from '@apollo/client';

export const GET_TASKS = gql`
  query GetTasks($filters: TaskFilterInput) {
    tasks(filters: $filters) {
      id
      title
      description
      category
      platform
      demand
      estimatedPay
      trending
      createdAt
      updatedAt
    }
  }
`;

export const GET_TRENDING = gql`
  query GetTrending {
    trendingTasks {
      id
      title
      description
      category
      platform
      demand
      estimatedPay
      trending
      createdAt
    }
  }
`;

export const SEED_TASKS = gql`
  mutation SeedTasks {
    seedTasks {
      id
      title
      platform
    }
  }
`;
