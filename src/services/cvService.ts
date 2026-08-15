import { CV } from '@/types';
import { cvData } from '@/data/cv';

export async function getCv(): Promise<CV> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return cvData;
}
