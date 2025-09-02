'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function useQueryState(key: string, defaultValue: string = '') {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const value = searchParams?.get(key) || defaultValue;

  const setValue = (newValue: string | null) => {
    const params = new URLSearchParams(searchParams?.toString());

    if (newValue === null || newValue === '') {
      params.delete(key);
    } else {
      params.set(key, newValue);
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return [value, setValue] as const;
}
