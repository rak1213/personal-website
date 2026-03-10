'use client';

import { useState, useEffect } from 'react';
import { fetchSectionData } from '@/lib/api';

export function useSectionData<T>(section: string, fallback: T): T {
  const [data, setData] = useState<T>(fallback);

  useEffect(() => {
    fetchSectionData<T>(section).then((result) => {
      if (result) setData(result);
    });
  }, [section]);

  return data;
}
