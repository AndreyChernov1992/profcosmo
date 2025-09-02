import { useDispatch, useSelector, useStore } from 'react-redux';

import type { AppDispatch, AppStore, RootState } from '@/src/app/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: <TSelected = unknown>(
  selector: (state: RootState) => TSelected
) => TSelected = useSelector;
export const useAppStore = () => useStore<AppStore>();
