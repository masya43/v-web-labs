import { createContext, useState, type ReactNode } from 'react';
import { type StoreApi } from 'zustand';
import { type TState } from './types';
import { populateStore } from './store';

export const StoreContext = createContext<StoreApi<TState> | null>(null);

export const StoreProvider = ({
  initialState,
  children,
}: {
  initialState: Pick<TState, 'products'>;
  children?: ReactNode;
}) => {
  const [store] = useState(() => populateStore(initialState));
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};
