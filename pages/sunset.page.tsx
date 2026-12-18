import { Box, Typography } from '@mui/material';
import { MainLayout } from 'src/layouts/MainLayout';
import {
  Contracts,
  Renounce,
  ResolutionRecord,
  StaySafe,
  SunsetIntro,
  SunsetTitle,
  WhatChanged,
  WhatHappened,
  WhatToDo,
  WithdrawWithoutApp,
} from 'src/modules/sunset/SunsetNoticeSections';
import { useSunsetPhase } from 'src/modules/sunset/useSunsetPhase';

export default function SunsetPage() {
  const phase = useSunsetPhase();

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 820,
        mx: 'auto',
        px: { xs: 4, md: 6 },
        pt: { xs: 2, md: 4 },
        pb: { xs: 8, md: 12 },
      }}
    >
      {phase && (
        <>
          <Typography variant="h1" component="h1" sx={{ mb: 4 }}>
            <SunsetTitle phase={phase} />
          </Typography>
          <SunsetIntro phase={phase} />
        </>
      )}
      <WhatHappened />
      <WhatChanged />
      <WhatToDo />
      {phase && <Renounce phase={phase} />}
      <StaySafe />
      <Contracts />
      <WithdrawWithoutApp />
      <ResolutionRecord />
    </Box>
  );
}

SunsetPage.getLayout = function getLayout(page: React.ReactElement) {
  return <MainLayout>{page}</MainLayout>;
};
