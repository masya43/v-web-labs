import { useContext } from 'react';
import { useStore as useZustandStore } from 'zustand';
import { StoreContext } from './context';
import { type TState } from './types';

export const useStore = <S,>(selector: (state: TState) => S): S => {
  const store = useContext(StoreContext);

  if (!store) {
    throw new Error('[ERROR] useStore must be used within StoreProvider');
  }

  return useZustandStore(store, selector);
};
