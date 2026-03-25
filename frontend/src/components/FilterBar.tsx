'use client';

import { useState } from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  SelectChangeEvent,
  Button,
  Typography,
} from '@mui/material';
import { DemandLevel } from '@/lib/types';

export interface FilterState {
  category: string;
  platform: string;
  demand: DemandLevel | '';
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

const CATEGORIES = [
  'Delivery',
  'Quality Control',
  'Logistics',
  'Data Entry',
  'Content Writing',
  'Market Research',
  'Content Moderation',
  'Data Collection',
  'AI Training',
];

const PLATFORMS = [
  'DoorDash',
  'Amazon',
  'Upwork',
  'Fiverr',
  'Mechanical Turk',
  'Lionbridge',
  'Various',
];

const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Newest' },
  { value: 'estimatedPay', label: 'Highest Pay' },
  { value: 'demand', label: 'Demand Level' },
  { value: 'title', label: 'Title' },
];

interface FilterBarProps {
  onFilter: (filters: FilterState) => void;
  onClear: () => void;
  total: number;
}

export default function FilterBar({ onFilter, onClear, total }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    platform: '',
    demand: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const handleChange = (field: keyof FilterState) => (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    const updated = { ...filters, [field]: value };
    setFilters(updated);
    onFilter(updated);
  };

  const handleClear = () => {
    const reset: FilterState = {
      category: '',
      platform: '',
      demand: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    };
    setFilters(reset);
    onClear();
  };

  const activeCount = [filters.category, filters.platform, filters.demand].filter(Boolean).length;

  return (
    <Box
      sx={{
        background: 'rgba(26, 26, 46, 0.9)',
        border: '1px solid rgba(124, 58, 237, 0.2)',
        borderRadius: 3,
        p: 3,
        mb: 4,
        backdropFilter: 'blur(12px)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'center',
        }}
      >
        {/* Category */}
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={filters.category}
            label="Category"
            onChange={handleChange('category')}
            sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <MenuItem value="">All Categories</MenuItem>
            {CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Platform */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Platform</InputLabel>
          <Select
            value={filters.platform}
            label="Platform"
            onChange={handleChange('platform')}
            sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <MenuItem value="">All Platforms</MenuItem>
            {PLATFORMS.map((p) => (
              <MenuItem key={p} value={p}>{p}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Demand */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Demand</InputLabel>
          <Select
            value={filters.demand}
            label="Demand"
            onChange={handleChange('demand')}
            sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <MenuItem value="">All Levels</MenuItem>
            <MenuItem value={DemandLevel.HIGH}>🔥 High</MenuItem>
            <MenuItem value={DemandLevel.MEDIUM}>⚡ Medium</MenuItem>
            <MenuItem value={DemandLevel.LOW}>📉 Low</MenuItem>
          </Select>
        </FormControl>

        {/* Sort */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={filters.sortBy}
            label="Sort By"
            onChange={handleChange('sortBy')}
            sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            {SORT_OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Sort Direction */}
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Order</InputLabel>
          <Select
            value={filters.sortOrder}
            label="Order"
            onChange={handleChange('sortOrder')}
            sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            <MenuItem value="desc">⬇️ Desc</MenuItem>
            <MenuItem value="asc">⬆️ Asc</MenuItem>
          </Select>
        </FormControl>

        {activeCount > 0 && (
          <Button
            variant="outlined"
            color="secondary"
            size="small"
            onClick={handleClear}
            sx={{ height: 40 }}
          >
            Clear ({activeCount})
          </Button>
        )}

        <Box sx={{ ml: 'auto' }}>
          <Typography variant="body2" color="text.secondary">
            Showing <strong style={{ color: '#a78bfa' }}>{total}</strong> tasks
          </Typography>
        </Box>
      </Box>

      {/* Active filter chips */}
      {activeCount > 0 && (
        <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
          {filters.category && (
            <Chip
              label={filters.category}
              size="small"
              onDelete={() => { setFilters({ ...filters, category: '' }); onFilter({ ...filters, category: '' }); }}
              color="primary"
              variant="outlined"
            />
          )}
          {filters.platform && (
            <Chip
              label={filters.platform}
              size="small"
              onDelete={() => { setFilters({ ...filters, platform: '' }); onFilter({ ...filters, platform: '' }); }}
              color="primary"
              variant="outlined"
            />
          )}
          {filters.demand && (
            <Chip
              label={`${filters.demand} demand`}
              size="small"
              onDelete={() => { setFilters({ ...filters, demand: '' }); onFilter({ ...filters, demand: '' }); }}
              color="primary"
              variant="outlined"
            />
          )}
        </Box>
      )}
    </Box>
  );
}
