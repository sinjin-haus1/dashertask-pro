'use client';

import { ApolloProvider } from '@apollo/client';
import { apolloClient } from '@/lib/apollo-client';
import TaskDashboard from '@/components/TaskDashboard';

export default function Home() {
  return (
    <ApolloProvider client={apolloClient}>
      <TaskDashboard />
    </ApolloProvider>
  );
}
