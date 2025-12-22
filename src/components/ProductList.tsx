import { useMemo, useCallback } from 'react';
import { useStore } from '../store/useStore';
import { type TProduct } from '../store/types';

export const ProductList = (): JSX.Element => {
  const products = useStore((s) => s.products);
  const query = useStore((s) => s.query);
  const addProduct = useStore((s) => s.addProduct);
  const removeProduct = useStore((s) => s.removeProduct);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return products;
    return products.filter((p) => p.name.toLowerCase().includes(needle));
  }, [products, query]);

  const handleAdd = useCallback(() => {
    const newProduct: TProduct = {
      id: Date.now(),
      name: 'Новый товар',
      price: 100,
    };
    addProduct(newProduct);
  }, [addProduct]);

  return (
    <div>
      <ul className="list">
        {filtered.map((p) => (
          <li className="item" key={p.id}>
            <span>
              {p.name} — {p.price}
            </span>
            <button className="btn" onClick={() => removeProduct(p.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>

      <p className="muted">
        Показано: {filtered.length} из {products.length}
      </p>

      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={handleAdd}>
          Добавить товар
        </button>
      </div>
    </div>
  );
};
