import { StoreProvider } from './store/context';
import { type TProduct } from './store/types';
import { Search } from './components/Search';
import { ProductList } from './components/ProductList';

const products: TProduct[] = [
  { id: 1, name: 'Товар 1', price: 100 },
  { id: 2, name: 'Товар 2', price: 200 },
  { id: 3, name: 'Товар 3', price: 300 },
];

export default function App(): JSX.Element {
  return (
    <StoreProvider initialState={{ products }}>
      <div className="app">
        <header className="header">
          <h1 className="title">Лабораторная работа №3</h1>
          <p className="subtitle">Глобальное состояние (zustand + Context) и глобальный поиск</p>
        </header>

        <main className="card">
          <Search />
          <ProductList />
        </main>
      </div>
    </StoreProvider>
  );
}
