import { Box, Typography } from '@mui/material';
import { Link } from 'src/components/primitives/Link';
import { SUNSET } from 'src/ui-config/sunset';

import { useSunsetPhase } from './useSunsetPhase';

export const SUNSET_PAGE = '/sunset';

// Shown on every page, and cannot be dismissed.
export function SunsetBanner() {
  const phase = useSunsetPhase();
  if (!phase) return null;

  return (
    <Box
      role="status"
      sx={{
        bgcolor: 'warning.200',
        color: 'warning.100',
        borderBottom: '1px solid',
        borderColor: 'warning.main',
        px: { xs: 4, md: 6 },
        py: 2,
        mb: 3,
        textAlign: 'center',
      }}
    >
      <Typography variant="main14" component="span" sx={{ mr: 1 }}>
        {phase === 'before' ? 'MORE Markets is winding down.' : 'MORE Markets has wound down.'}
      </Typography>
      <Typography variant="description" component="span">
        {phase === 'before'
          ? `New deposits and borrowing are closed; withdrawals, repayments and liquidations stay open. All admin control will be given up permanently on ${SUNSET.renounceDateLabel}.`
          : `On ${SUNSET.renounceDateLabel} all admin control was given up permanently. Your funds stay withdrawable directly from the contracts.`}
      </Typography>{' '}
      <Link
        href={SUNSET_PAGE}
        sx={{
          color: 'inherit',
          textDecoration: 'underline',
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}
      >
        Read the notice
      </Link>
    </Box>
  );
}
