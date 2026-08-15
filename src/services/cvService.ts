import type { Cv } from '../types';
import { cvFixture } from '../data/cv';

const SIMULATED_LATENCY_MS = 250;

export async function getCv(): Promise<Cv> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(cvFixture), SIMULATED_LATENCY_MS);
  });
}
