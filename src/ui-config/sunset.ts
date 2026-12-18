// Every value the sunset banner, popup and /sunset page show.
//
// The texts follow the annex (public notice) of more-sunset-resolution-v1. The same content
// lives in the MORE-Landing repo (sunset/sunset.js): change both together.
//
// A value left at null is not shown.

export type SunsetPhase = 'before' | 'after';

export interface SunsetTx {
  date: string;
  hash: string;
}

export interface SunsetResolution {
  sha256: string;
  ipfsCid: string;
  /** Permalink with the commit SHA: https://github.com/<org>/<repo>/blob/<commit>/<file> */
  githubUrl: string;
  /** Hash of the Safe transaction that carries the file's SHA-256 (the anchor). */
  anchorTx: string;
}

export const SUNSET = {
  explorer: 'https://evm.flow.com',
  officialApp: 'app.more.markets',

  attackDate: '16 Nov 2026',
  attackUnbackedDebt: '18,357,694 WFLOW',
  ankrFlowAttackDate: '31 August',

  freeze: {
    date: '20 Nov 2026',
    hash: '0x6812564bcbfc6e63eda9abdb7d56e53bf0cf9d23956c171efe545295b0f15892',
  } as SunsetTx,

  /** The transaction that set the WFLOW and ankrFLOW liquidation bonus to 101%. */
  bonusChange: {
    date: '10 Dec 2026',
    hash: '0xc391ec48f92ab42990e33e05e19ecee381b3058f995d5a2b0a19f9a0f529f195',
  } as SunsetTx | null,

  renounceDateLabel: '28 February 2027',
  /** From this instant (1 Mar 2027 00:00 UTC) every text switches to the past tense. */
  renounceDoneAt: Date.UTC(2027, 2, 1),
  /** TO FILL after execution: the renounce transaction of 28 Feb 2027. */
  renounceTx: null as string | null,

  /** The resolution file, its copies, and the Safe transaction that carries its SHA-256. */
  resolution: {
    sha256: '8b1d5346c67e76070b97edb208a0b413c46f56e4941a3ac40168bed19e6dd628',
    ipfsCid: 'bafkreieldvjunrt6oydqxf7nwiekbnatyrxvnzeudi5mialix3iz43owfa',
    githubUrl:
      'https://github.com/MOREProtocol/MORE-Markets/blob/7cbf3795de40d077db219670866ec5857e0c857f/docs/more-sunset-resolution-v1.md',
    anchorTx: '0xc987b2bc458b791a61d72b6311d1c0e83ed4a3eafb7595a7e608308e46e3b03c',
  } as SunsetResolution | null,

  pool: '0xbC92aaC2DBBF42215248B5688eB3D3d2b32F2c8d',
  contracts: [
    { name: 'Pool', address: '0xbC92aaC2DBBF42215248B5688eB3D3d2b32F2c8d' },
    { name: 'PoolAddressesProvider', address: '0x1830a96466d1d108935865c75B0a9548681Cfd9A' },
    { name: 'ACLManager', address: '0x5729Bd11b09fA80487221C32F47d22fC255B1A5D' },
    { name: 'mFlowWFLOW', address: '0x02BF4bd075c1b7C8D85F54777eaAA3638135c059' },
    { name: 'WFLOW', address: '0xd3bf53dac106a0290b0483ecbc89d40fcc961f3e' },
    { name: 'ankrFLOW', address: '0x1b97100ea1d7126c4d60027e231ea4cb25314bdb' },
  ],
  maxUint256: '115792089237316195423570985008687907853269984665640564039457584007913129639935',
};

export const getSunsetPhase = (now: number): SunsetPhase =>
  now >= SUNSET.renounceDoneAt ? 'after' : 'before';

export const explorerTx = (hash: string) => `${SUNSET.explorer}/tx/${hash}`;
export const explorerAddress = (address: string) => `${SUNSET.explorer}/address/${address}`;
