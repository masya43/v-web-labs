// --- Простая "модель корзины" в localStorage ---
const CART_KEY = 'cartIds';

function loadCart(): Set<string> {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      return new Set(parsed.map(String)); // гарантируем string
    }
    return new Set();
  } catch {
    return new Set();
  }
}

function saveCart(set: Set<string>): void {
  localStorage.setItem(CART_KEY, JSON.stringify([...set]));
}

const cart = loadCart();

// --- Инициализация карточек согласно cart ---
function hydrateCartUI(): void {
  document.querySelectorAll('.add-btn').forEach((btn) => {
    const button = btn as HTMLButtonElement;
    const id = button.dataset.id;
    if (!id) return;

    if (cart.has(id)) {
      button.classList.add('is-in-cart');
      button.textContent = 'В корзине';
      button.setAttribute('aria-pressed', 'true');
    } else {
      button.classList.remove('is-in-cart');
      button.textContent = 'Добавить в корзину';
      button.setAttribute('aria-pressed', 'false');
    }
  });
}

// --- Тоггл корзины (делегирование событий) ---
document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('.add-btn');
  if (!btn) return;

  const button = btn as HTMLButtonElement;
  const id = button.dataset.id;
  if (!id) return;

  if (cart.has(id)) {
    cart.delete(id);
  } else {
    cart.add(id);
  }

  saveCart(cart);
  hydrateCartUI();
});

// --- Поиск по data-title (регистронезависимый) ---
const searchInput = document.getElementById('searchInput') as HTMLInputElement | null;
const cards: HTMLElement[] = Array.from(document.querySelectorAll<HTMLElement>('.card'));

function applyFilter(q: string): void {
  const needle = q.trim().toLowerCase();
  cards.forEach((card) => {
    const title =
      (card.dataset.title ||
        card.querySelector('h3')?.textContent ||
        '') as string;
    const visible = needle === '' || title.toLowerCase().includes(needle);
    card.style.display = visible ? '' : 'none';
  });
}

searchInput?.addEventListener('input', (e) => {
  const input = e.target as HTMLInputElement;
  applyFilter(input.value);
});

// --- Первая отрисовка ---
hydrateCartUI();
applyFilter('');