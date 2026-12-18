import { useQueries } from '@tanstack/react-query';
import { useRootStore } from 'src/store/root';
import { MarketDataType } from 'src/ui-config/marketsConfig';
import { queryKeysFactory } from 'src/ui-config/queries';

import { HookOpts } from '../commonTypes';

export type UserDistributedReward = {
  merkle_root: string;
  reward_amount_wei: string;
  reward_token_address: string;
  merkle_proof: string[];
  reward_contract_address: string;
  claimed_amount: string; // enriched
  net_claimable_amount: string; // enriched
};

export type UserAccruingReward = {
  reward_token_address: string;
  tracked_token_address: string;
  amount_wei_estimated: string;
  updated_at: number;
};

export type UserRewardsResponse = {
  distributed: UserDistributedReward[];
  accruing: UserAccruingReward[];
};

const NO_REWARDS: UserRewardsResponse = { distributed: [], accruing: [] };

// MORE's rewards programs have ended and the rewards service (NEXT_PUBLIC_REWARD_URL) is shut
// down. The hook stays so its callers keep working: it returns no reward and sends no request.
export const useUserPoolsReservesRewardsHumanized = <T = UserRewardsResponse>(
  marketsData: MarketDataType[],
  opts?: HookOpts<UserRewardsResponse, T>
) => {
  const user = useRootStore((store) => store.account);
  return useQueries({
    queries: marketsData.map((marketData) => ({
      queryKey: queryKeysFactory.userPoolReservesRewardsDataHumanized(user, marketData),
      queryFn: async (): Promise<UserRewardsResponse> => NO_REWARDS,
      initialData: NO_REWARDS,
      staleTime: Infinity,
      ...opts,
    })),
  });
};

export const useUserPoolReservesRewardsHumanized = (marketData: MarketDataType) => {
  return useUserPoolsReservesRewardsHumanized([marketData])[0];
};
