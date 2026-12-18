import { useEffect, useState } from 'react';
import { getSunsetPhase, SunsetPhase } from 'src/ui-config/sunset';

// Read the clock in the browser only: pages are prerendered at build time, so a phase computed
// on the server could be stale and would not match the client on hydration.
export const useSunsetPhase = (): SunsetPhase | undefined => {
  const [phase, setPhase] = useState<SunsetPhase>();

  useEffect(() => {
    setPhase(getSunsetPhase(Date.now()));
  }, []);

  return phase;
};
