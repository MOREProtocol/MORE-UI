import { Box, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { Link } from 'src/components/primitives/Link';
import { explorerAddress, explorerTx, SUNSET, SunsetPhase } from 'src/ui-config/sunset';

// Texts of the annex (public notice) of more-sunset-resolution-v1. The 'after' variants are
// the same statements in the past tense, for when 28 Feb 2027 has passed.

const mono = { fontFamily: 'monospace', overflowWrap: 'anywhere' } as const;

const TxLink = ({ hash }: { hash: string }) => (
  <Link href={explorerTx(hash)} sx={{ ...mono, color: 'inherit', textDecoration: 'underline' }}>
    {hash}
  </Link>
);

export const NoticeSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <Box component="section" sx={{ mb: 5 }}>
    <Typography variant="h3" sx={{ mb: 2 }}>
      {title}
    </Typography>
    <Box
      sx={{
        typography: 'description',
        color: 'text.primary',
        '& p': { m: 0, mb: 2 },
        '& ul, & ol': { m: 0, mb: 2, pl: 5 },
        '& li': { mb: 1 },
      }}
    >
      {children}
    </Box>
  </Box>
);

export const SunsetTitle = ({ phase }: { phase: SunsetPhase }) => (
  <>{phase === 'before' ? 'MORE Markets is winding down' : 'MORE Markets has wound down'}</>
);

export const SunsetIntro = ({ phase }: { phase: SunsetPhase }) => (
  <Typography variant="description" component="p" sx={{ mb: 5 }}>
    MORE Markets on Flow EVM is closed to new deposits and new borrowing. Withdrawals, repayments
    and liquidations stay open.{' '}
    {phase === 'before'
      ? `On ${SUNSET.renounceDateLabel} all admin control will be given up permanently.`
      : `On ${SUNSET.renounceDateLabel} all admin control was given up permanently.`}
  </Typography>
);

export const WhatHappened = () => (
  <NoticeSection title="What happened">
    <p>
      On {SUNSET.attackDate}, an attacker drained the WFLOW reserve of the MORE Markets lending
      pool. The attacker left {SUNSET.attackUnbackedDebt} of unbacked debt and kept the borrowed
      WFLOW. MORE&apos;s largest lender covered the loss, making all users whole. This attack, along
      with that of ankrFLOW on {SUNSET.ankrFlowAttackDate} have led to the decision to wind down.
    </p>
  </NoticeSection>
);

export const WhatChanged = () => (
  <NoticeSection title={`What changed on ${SUNSET.freeze.date}`}>
    <p>
      Transaction <TxLink hash={SUNSET.freeze.hash} />
    </p>
    <ul>
      <li>Every market is frozen: no new supply and no new borrowing.</li>
      <li>Withdraw, repay and liquidate work as before.</li>
      <li>WFLOW interest rates are back to the model in place before {SUNSET.attackDate}.</li>
    </ul>
    {SUNSET.bonusChange && (
      <p>
        On {SUNSET.bonusChange.date} (transaction <TxLink hash={SUNSET.bonusChange.hash} />
        ), the liquidation bonus on WFLOW and ankrFLOW collateral was set to 1%, in e-mode or not.
      </p>
    )}
  </NoticeSection>
);

export const WhatToDo = () => (
  <NoticeSection title="What you should do">
    <ul>
      <li>Lenders: withdraw at {SUNSET.officialApp}.</li>
      <li>Borrowers: repay your debt, then withdraw your collateral.</li>
      <li>
        If the WFLOW you lent is currently borrowed, you can withdraw it as borrowers repay or are
        liquidated.
      </li>
    </ul>
  </NoticeSection>
);

export const Renounce = ({ phase }: { phase: SunsetPhase }) => (
  <NoticeSection
    title={
      phase === 'before'
        ? `What happens on ${SUNSET.renounceDateLabel}`
        : `What happened on ${SUNSET.renounceDateLabel}`
    }
  >
    {phase === 'before' ? (
      <p>
        The MORE Markets multisig will permanently give up every admin role. After that nobody, MORE
        included, can change parameters, pause, upgrade or fix the contracts. Your funds stay
        withdrawable directly from the contracts.
      </p>
    ) : (
      <p>
        The MORE Markets multisig permanently gave up every admin role
        {SUNSET.renounceTx ? (
          <>
            {' '}
            (transaction <TxLink hash={SUNSET.renounceTx} />)
          </>
        ) : null}
        . Since then nobody, MORE included, can change parameters, pause, upgrade or fix the
        contracts. Your funds stay withdrawable directly from the contracts.
      </p>
    )}
  </NoticeSection>
);

export const StaySafe = () => (
  <NoticeSection title="Stay safe">
    <ul>
      <li>The only official app is {SUNSET.officialApp}.</li>
      <li>There is no token, airdrop, claim or migration contract.</li>
      <li>Nobody from MORE will DM you.</li>
      <li>
        MORE does not recommend any other protocol. Where you move your funds is your decision.
      </li>
    </ul>
  </NoticeSection>
);

export const Contracts = () => (
  <NoticeSection title="Contracts (Flow EVM)">
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'max-content 1fr' },
        columnGap: 4,
        rowGap: { xs: 0.5, sm: 1.5 },
      }}
    >
      {SUNSET.contracts.map(({ name, address }) => (
        <Box key={address} sx={{ display: 'contents' }}>
          <Typography variant="main14" sx={{ mt: { xs: 2, sm: 0 } }}>
            {name}
          </Typography>
          <Link
            href={explorerAddress(address)}
            sx={{ ...mono, color: 'inherit', textDecoration: 'underline', fontSize: 14 }}
          >
            {address}
          </Link>
        </Box>
      ))}
    </Box>
  </NoticeSection>
);

// The popup shows the Pool address shortened (0xbC92…); the link still opens the full address.
export const WithdrawWithoutApp = ({ shortPool = false }: { shortPool?: boolean }) => (
  <NoticeSection title="Withdrawing without the app">
    <ol>
      <li>
        Open the Pool at{' '}
        <Link
          href={explorerAddress(SUNSET.pool)}
          sx={{ ...mono, color: 'inherit', textDecoration: 'underline' }}
        >
          evm.flow.com/address/{shortPool ? `${SUNSET.pool.slice(0, 6)}…` : SUNSET.pool}
        </Link>{' '}
        and check the address character by character.
      </li>
      <li>Go to Contract, then Write proxy, and connect your wallet.</li>
      <li>
        To withdraw, call{' '}
        <Box component="code" sx={mono}>
          withdraw(asset, amount, to)
        </Box>
        . Use the underlying token address as asset, your own address as to, and{' '}
        <Box component="code" sx={mono}>
          {SUNSET.maxUint256}
        </Box>{' '}
        as amount to take your full balance.
      </li>
      <li>
        To repay, first approve the Pool on the debt token, then call{' '}
        <Box component="code" sx={mono}>
          repay(asset, amount, 2, yourAddress)
        </Box>
        .
      </li>
    </ol>
  </NoticeSection>
);

export const ResolutionRecord = () => {
  const r = SUNSET.resolution;
  if (!r) return null;
  return (
    <NoticeSection title="Resolution of the MORE Markets multisig">
      <p>
        This notice is the annex of the resolution adopted by the MORE Markets 5/9 multisig on Flow
        EVM. The resolution took effect with Safe transaction <TxLink hash={r.anchorTx} />, which
        carries the SHA-256 hash of the resolution file.
      </p>
      <ul>
        <li>
          SHA-256:{' '}
          <Box component="code" sx={mono}>
            {r.sha256}
          </Box>
        </li>
        <li>
          IPFS:{' '}
          <Box component="code" sx={mono}>
            ipfs://{r.ipfsCid}
          </Box>
        </li>
        <li>
          GitHub:{' '}
          <Link href={r.githubUrl} sx={{ ...mono, color: 'inherit', textDecoration: 'underline' }}>
            {r.githubUrl}
          </Link>
        </li>
      </ul>
    </NoticeSection>
  );
};
