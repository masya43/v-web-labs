export type TProduct = {
  id: number;
  name: string;
  price: number;
};

export type TState = {
  products: TProduct[];
  query: string;

  addProduct: (product: TProduct) => void;
  removeProduct: (id: number) => void;

  setQuery: (q: string) => void;
};
