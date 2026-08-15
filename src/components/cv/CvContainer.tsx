'use client';

import { useCallback, useEffect, useState } from 'react';
import { CV } from '@/types';
import { getCv } from '@/services/cvService';
import { ProfileHeader } from './ProfileHeader';
import { SkillsSection } from './SkillsSection';
import { CvSkeleton } from './CvSkeleton';
import { CvError } from './CvError';

export function CvContainer() {
  const [cv, setCv] = useState<CV | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCv();
      setCv(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load CV'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return <CvSkeleton />;
  }

  if (error || !cv) {
    return <CvError error={error} onRetry={load} />;
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-12">
      <ProfileHeader cv={cv} />
      <SkillsSection skills={cv.skills} />
    </main>
  );
}
