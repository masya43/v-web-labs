import { useStore } from '../store/useStore';

export const Search = (): JSX.Element => {
  const query = useStore((s) => s.query);
  const setQuery = useStore((s) => s.setQuery);

  return (
    <div className="row">
      <input
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск товара"
      />
      <button className="btn" onClick={() => setQuery('')}>
        Очистить
      </button>
    </div>
  );
};
