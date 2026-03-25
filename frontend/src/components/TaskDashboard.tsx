'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  Box,
  Container,
  Typography,
  Grid2 as Grid,
  Alert,
  Skeleton,
  Fab,
  Snackbar,
  Chip,
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import TaskCard from './TaskCard';
import FilterBar, { FilterState } from './FilterBar';
import { GET_TASKS, GET_TRENDING, SEED_TASKS } from '@/lib/graphql';
import { Task, DemandLevel } from '@/lib/types';

const ALL_TASKS_QUERY = `
  query GetAllTasks {
    tasks {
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

function buildVariables(filters: FilterState) {
  const f: Record<string, string> = {};
  if (filters.category) f.category = filters.category;
  if (filters.platform) f.platform = filters.platform;
  if (filters.demand) f.demand = filters.demand;
  f.sortBy = filters.sortBy || 'createdAt';
  f.sortOrder = filters.sortOrder || 'desc';
  return Object.keys(f).length ? { filters: f } : {};
}

export default function TaskDashboard() {
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    platform: '',
    demand: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const [showSnackbar, setShowSnackbar] = useState(false);

  const {
    data,
    loading,
    error,
    refetch,
  } = useQuery<{ tasks: Task[] }>(GET_TASKS, {
    variables: buildVariables(filters),
  });

  const [seedTasks, { loading: seeding }] = useMutation(SEED_TASKS, {
    onCompleted: () => {
      refetch();
      setShowSnackbar(true);
    },
  });

  useEffect(() => {
    // Auto-seed if no tasks exist
    if (!loading && data?.tasks?.length === 0) {
      seedTasks();
    }
  }, [loading, data]);

  const handleFilter = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleClear = () => {
    setFilters({
      category: '',
      platform: '',
      demand: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
  };

  const tasks = data?.tasks || [];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 50%, #0f0f1a 100%)',
        pb: 8,
      }}
    >
      {/* Hero Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(6, 182, 212, 0.1))',
          borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
          py: { xs: 4, md: 6 },
          px: 2,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 4px 20px rgba(124, 58, 237, 0.5)',
              }}
            >
              🚀
            </Box>
            <Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  background: 'linear-gradient(90deg, #f1f5f9, #a78bfa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '1.8rem', md: '2.5rem' },
                }}
              >
                DasherTask Pro
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Discover high-demand tasks AI agents are paying humans for
              </Typography>
            </Box>
          </Box>

          {/* Stats row */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
            {[
              { label: 'Total Tasks', value: tasks.length, color: '#7c3aed' },
              { label: 'High Demand', value: tasks.filter(t => t.demand === DemandLevel.HIGH).length, color: '#ef4444' },
              { label: 'Trending', value: tasks.filter(t => t.trending).length, color: '#06b6d4' },
            ].map((stat) => (
              <Box
                key={stat.label}
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  textAlign: 'center',
                }}
              >
                <Typography variant="h5" sx={{ color: stat.color, fontWeight: 800 }}>
                  {loading ? '—' : stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        {/* Filter Bar */}
        <FilterBar
          onFilter={handleFilter}
          onClear={handleClear}
          total={tasks.length}
        />

        {/* Error */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error.message} — Make sure the backend is running on port 3000.
          </Alert>
        )}

        {/* Loading skeletons */}
        {loading && (
          <Grid container spacing={3}>
            {[...Array(6)].map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
                <Skeleton
                  variant="rounded"
                  height={260}
                  sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 3 }}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Task Grid */}
        {!loading && tasks.length > 0 && (
          <Grid container spacing={3}>
            {tasks.map((task, i) => (
              <Grid key={task.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <TaskCard task={task} index={i} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Empty state */}
        {!loading && tasks.length === 0 && !error && (
          <Box
            sx={{
              textAlign: 'center',
              py: 10,
              px: 3,
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 4,
              border: '1px dashed rgba(124, 58, 237, 0.3)',
            }}
          >
            <Typography variant="h5" sx={{ mb: 1, opacity: 0.5 }}>
              No tasks found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Try adjusting your filters or seed the database.
            </Typography>
            <Chip
              icon={<RefreshIcon />}
              label={seeding ? 'Seeding...' : 'Seed Database'}
              onClick={() => seedTasks()}
              color="primary"
              sx={{ cursor: 'pointer' }}
            />
          </Box>
        )}
      </Container>

      {/* Refresh FAB */}
      <Fab
        color="primary"
        onClick={() => refetch()}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
          boxShadow: '0 4px 20px rgba(124, 58, 237, 0.5)',
          '&:hover': {
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
          },
        }}
      >
        <RefreshIcon />
      </Fab>

      {/* Snackbar */}
      <Snackbar
        open={showSnackbar}
        autoHideDuration={3000}
        onClose={() => setShowSnackbar(false)}
        message="✅ Database seeded with 10 sample tasks!"
      />
    </Box>
  );
}
