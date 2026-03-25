'use client';

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  Button,
  LinearProgress,
  Avatar,
} from '@mui/material';
import {
  TrendingUp as TrendingIcon,
  AttachMoney as MoneyIcon,
  Category as CategoryIcon,
  Public as PlatformIcon,
} from '@mui/icons-material';
import { Task, DemandLevel } from '@/lib/types';

const DEMAND_CONFIG = {
  [DemandLevel.HIGH]: {
    label: '🔥 High Demand',
    color: 'error' as const,
    progress: 85,
  },
  [DemandLevel.MEDIUM]: {
    label: '⚡ Medium Demand',
    color: 'warning' as const,
    progress: 55,
  },
  [DemandLevel.LOW]: {
    label: '📉 Low Demand',
    color: 'success' as const,
    progress: 25,
  },
};

const PLATFORM_COLORS: Record<string, string> = {
  DoorDash: '#ff3008',
  Amazon: '#FF9900',
  Upwork: '#14a800',
  Fiverr: '#1dbf73',
  'Mechanical Turk': '#8c45cf',
  Lionbridge: '#0099cc',
  Various: '#6366f1',
};

interface TaskCardProps {
  task: Task;
  index: number;
}

export default function TaskCard({ task, index }: TaskCardProps) {
  const demand = DEMAND_CONFIG[task.demand];
  const platformColor = PLATFORM_COLORS[task.platform] || '#7c3aed';

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        animation: `fadeSlideIn 0.4s ease-out ${index * 0.05}s both`,
        '@keyframes fadeSlideIn': {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 8px 32px rgba(124, 58, 237, 0.3)`,
          borderColor: 'rgba(124, 58, 237, 0.5)',
        },
      }}
    >
      <CardContent sx={{ flex: 1, pb: 1 }}>
        {/* Header: platform + trending */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar
              sx={{
                width: 28,
                height: 28,
                background: platformColor,
                fontSize: '0.7rem',
                fontWeight: 700,
              }}
            >
              {task.platform[0]}
            </Avatar>
            <Typography variant="caption" sx={{ color: platformColor, fontWeight: 600, fontSize: '0.7rem' }}>
              {task.platform}
            </Typography>
          </Box>
          {task.trending && (
            <Chip
              icon={<TrendingIcon sx={{ fontSize: '12px !important' }} />}
              label="Trending"
              size="small"
              color="secondary"
              sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700 }}
            />
          )}
        </Box>

        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            fontSize: '0.95rem',
            fontWeight: 700,
            mb: 1,
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {task.title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            lineHeight: 1.5,
            fontSize: '0.8rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {task.description}
        </Typography>

        {/* Demand meter */}
        <Box sx={{ mb: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
              {demand.label}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={demand.progress}
            color={demand.color}
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: 'rgba(255,255,255,0.05)',
            }}
          />
        </Box>

        {/* Category chip */}
        <Chip
          icon={<CategoryIcon sx={{ fontSize: '12px !important' }} />}
          label={task.category}
          size="small"
          variant="outlined"
          sx={{ fontSize: '0.7rem', height: 24, mb: 1 }}
        />
      </CardContent>

      {/* Footer: pay + CTA */}
      <CardActions sx={{ px: 2, pt: 0, pb: 2, justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <MoneyIcon sx={{ color: '#22c55e', fontSize: '1.1rem' }} />
          <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 800, fontSize: '1.1rem' }}>
            ${task.estimatedPay}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            /task
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="small"
          sx={{
            background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
            fontSize: '0.75rem',
            px: 2,
            boxShadow: '0 2px 12px rgba(124, 58, 237, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            },
          }}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}
