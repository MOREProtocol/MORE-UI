import { useQueries } from '@tanstack/react-query';
import { MarketDataType } from 'src/ui-config/marketsConfig';
import { queryKeysFactory } from 'src/ui-config/queries';

import { HookOpts } from '../commonTypes';

export type PoolReservesRewardsHumanized = {
  id: number;
  name: string;
  start_timestamp: number;
  end_timestamp: number;
  reward_token_address: string;
  total_reward_amount_wei: string;
  tracked_token_address: string;
  tracked_token_type: 'supply' | 'borrow' | 'supply_and_borrow';
  created_at: number;
  emission_wei_per_second: string;
  // enriched client-side
  reward_token_symbol?: string;
  incentive_apr_supply?: number;
  incentive_apr_borrow?: number;
};

// MORE's rewards programs have ended and the rewards service (NEXT_PUBLIC_REWARD_URL) is shut
// down. The hook stays so its callers keep working: it returns no reward and sends no request.
export const usePoolsReservesRewardsHumanized = <T = PoolReservesRewardsHumanized[]>(
  marketsData: MarketDataType[],
  opts?: HookOpts<PoolReservesRewardsHumanized[], T>
) => {
  return useQueries({
    queries: marketsData.map((marketData) => ({
      queryKey: queryKeysFactory.poolReservesRewardsDataHumanized(marketData),
      queryFn: async (): Promise<PoolReservesRewardsHumanized[]> => [],
      initialData: [] as PoolReservesRewardsHumanized[],
      staleTime: Infinity,
      meta: {},
      ...opts,
    })),
  });
};

export const usePoolReservesRewardsHumanized = (marketData: MarketDataType) => {
  return usePoolsReservesRewardsHumanized([marketData])[0];
};
