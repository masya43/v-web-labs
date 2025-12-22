import { type StoreApi, createStore } from 'zustand';
import { type TState } from './types';

export const populateStore = (initialState: Pick<TState, 'products'>): StoreApi<TState> =>
  createStore<TState>((set, get) => ({
    ...initialState,
    query: '',

    setQuery: (q) => set(() => ({ query: q })),

    addProduct: (product) =>
      set((state) => ({
        products: [...state.products, product],
      })),

    removeProduct: (id) =>
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      })),

    // get здесь используется по методичке (мы его оставим полезным)
    // но фильтрацию делаем в компоненте через селекторы (query + products),
    // чтобы компонент подписывался на нужные поля.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _get: () => get(),
  }));
