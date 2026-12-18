import { Box, Button, Typography } from '@mui/material';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { BasicModal } from 'src/components/primitives/BasicModal';
import { Link } from 'src/components/primitives/Link';

import { SUNSET_PAGE } from './SunsetBanner';
import { SunsetTitle, WithdrawWithoutApp } from './SunsetNoticeSections';
import { useSunsetPhase } from './useSunsetPhase';

// A cookie with no expiry lives until the browser session ends and is shared by every tab,
// so the popup shows once per browser session.
const SEEN_COOKIE = 'more_sunset_notice_seen';

const hasSeenThisSession = () =>
  document.cookie.split('; ').some((c) => c.startsWith(`${SEEN_COOKIE}=`));

const markSeenThisSession = () => {
  document.cookie = `${SEEN_COOKIE}=1; path=/; SameSite=Lax`;
};

export function SunsetNoticeModal() {
  const phase = useSunsetPhase();
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The notice page already says everything.
    if (pathname === SUNSET_PAGE) return;
    if (!hasSeenThisSession()) setOpen(true);
  }, [pathname]);

  const close = () => {
    markSeenThisSession();
    setOpen(false);
  };

  if (!phase) return null;

  return (
    <BasicModal
      open={open}
      setOpen={(value) => (value ? setOpen(true) : close())}
      contentMaxWidth={560}
    >
      <Typography variant="h2" sx={{ mb: 4, pr: 8 }}>
        <SunsetTitle phase={phase} />
      </Typography>
      <WithdrawWithoutApp shortPool />
      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', xsm: 'row' } }}>
        <Button
          variant="outlined"
          component={Link}
          href={SUNSET_PAGE}
          onClick={close}
          sx={{ flex: 1 }}
        >
          Read the full notice
        </Button>
        <Button variant="contained" onClick={close} sx={{ flex: 1 }}>
          I understand
        </Button>
      </Box>
    </BasicModal>
  );
}
