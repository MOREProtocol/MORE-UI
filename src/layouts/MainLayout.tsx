import { Box } from '@mui/material';
import React, { ReactNode } from 'react';
import AnalyticsConsent from 'src/components/Analytics/AnalyticsConsent';
import { OmniRequestNotifications } from 'src/components/OmniRequestNotifications';
import { useGlobalOmniPolling } from 'src/hooks/vault/useGlobalOmniPolling';
import { FeedbackModal } from 'src/layouts/FeedbackDialog';
import { SunsetBanner } from 'src/modules/sunset/SunsetBanner';
import { SunsetNoticeModal } from 'src/modules/sunset/SunsetNoticeModal';
import { FORK_ENABLED } from 'src/utils/marketsAndNetworksConfig';

import { AppFooter } from './AppFooter';
import { AppHeader } from './AppHeader';

export function MainLayout({ children }: { children: ReactNode }) {
  useGlobalOmniPolling();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <SunsetBanner />
      <AppHeader />
      <Box
        component="main"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}
      >
        {children}
      </Box>
      <AppFooter />
      <FeedbackModal />
      <OmniRequestNotifications />
      <SunsetNoticeModal />
      {FORK_ENABLED ? null : <AnalyticsConsent />}
    </Box>
  );
}
