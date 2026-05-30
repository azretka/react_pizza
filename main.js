'use strict';

/* ============================================================
   DATA — моковые данные (замени на свои)
   ============================================================ */
const PIZZAS = [
  {
    id: 1,
    name: 'Чизбургер-пицца',
    category: 'meat',
    img: '',                    // ← укажи путь к фото
    basePrice: { thin: { 26: 395, 30: 485, 40: 575 }, traditional: { 26: 405, 30: 495, 40: 585 } },
    popularity: 95,
    hasThin: true,
    sizes: [26, 30, 40],
  },
  {
    id: 2,
    name: 'Сырная',
    category: 'veg',
    img: '',
    basePrice: { thin: { 26: 450, 30: 540, 40: 620 }, traditional: { 26: 460, 30: 550, 40: 630 } },
    popularity: 88,
    hasThin: true,
    sizes: [26, 30, 40],
  },
  {
    id: 3,
    name: 'Креветки по-азиатски',
    category: 'grill',
    img: '',
    basePrice: { thin: { 26: 290, 30: 380, 40: 470 }, traditional: { 26: 300, 30: 390, 40: 480 } },
    popularity: 72,
    hasThin: false,             // тонкое недоступно
    sizes: [26, 30, 40],
  },
  {
    id: 4,
    name: 'Сырный цыплёнок',
    category: 'meat',
    img: '',
    basePrice: { thin: { 26: 385, 30: 475, 40: 565 }, traditional: { 26: 395, 30: 485, 40: 575 } },
    popularity: 91,
    hasThin: true,
    sizes: [26, 30, 40],
  },
  {
    id: 5,
    name: 'Острая пепперони',
    category: 'spicy',
    img: '',
    basePrice: { thin: { 26: 370, 30: 460, 40: 550 }, traditional: { 26: 380, 30: 470, 40: 560 } },
    popularity: 84,
    hasThin: true,
    sizes: [26, 30, 40],
  },
  {
    id: 6,
    name: 'Овощная гриль',
    category: 'grill',
    img: '',
    basePrice: { thin: { 26: 310, 30: 400, 40: 490 }, traditional: { 26: 320, 30: 410, 40: 500 } },
    popularity: 60,
    hasThin: true,
    sizes: [26, 30, 40],
  },
  {
    id: 7,
    name: 'Закрытая с грибами',
    category: 'closed',
    img: '',
    basePrice: { thin: { 26: 340, 30: 430, 40: 510 }, traditional: { 26: 350, 30: 440, 40: 520 } },
    popularity: 55,
    hasThin: false,
    sizes: [26, 30, 40],
  },
  {
    id: 8,
    name: 'Маргарита',
    category: 'veg',
    img: '',
    basePrice: { thin: { 26: 280, 30: 370, 40: 460 }, traditional: { 26: 290, 30: 380, 40: 470 } },
    popularity: 78,
    hasThin: true,
    sizes: [26, 30, 40],
  },
];

const CATEGORY_LABELS = {
  all:    'Все пиццы',
  meat:   'Мясные пиццы',
  veg:    'Вегетарианские пиццы',
  grill:  'Пиццы на гриле',
  spicy:  'Острые пиццы',
  closed: 'Закрытые пиццы',
};

/* ============================================================
   STATE
   ============================================================ */
const state = {
  activeCategory: 'all',
  activeSort:     'popular',
  cart: {},          // { key: count } key = `${id}-${dough}-${size}`

  // Состояние каждой карточки
  cards: {},         // { id: { dough: 'thin'|'traditional', size: 26|30|40 } }
};

// Инициализируем дефолтное состояние карточек
PIZZAS.forEach(p => {
  state.cards[p.id] = {
    dough: p.hasThin ? 'thin' : 'traditional',
    size:  p.sizes[0],
  };
});

/* ============================================================
   DOM REFS
   ============================================================ */
const $ = id => document.getElementById(id);

const dom = {
  grid:        $('pizza-grid'),
  title:       $('catalog-title'),
  cartBtn:     $('cart-btn'),
  cartPrice:   $('cart-total-price'),
  cartCount:   $('cart-count'),
  sortTrigger: $('sort-trigger'),
  sortLabel:   $('sort-label'),
  sortDropdown:$('sort-dropdown'),
  sortWrapper: $('sort-wrapper'),
  catBtns:     document.querySelectorAll('.categories__btn'),
};

/* ============================================================
   UTILS
   ============================================================ */
function getPrice(pizza) {
  const { dough, size } = state.cards[pizza.id];
  return pizza.basePrice[dough][size];
}

function getCartKey(pizzaId) {
  const { dough, size } = state.cards[pizzaId];
  return `${pizzaId}-${dough}-${size}`;
}

function getCartTotal() {
  let total = 0;
  let count = 0;
  for (const [key, cnt] of Object.entries(state.cart)) {
    const id    = parseInt(key.split('-')[0]);
    const pizza = PIZZAS.find(p => p.id === id);
    const [, dough, size] = key.split('-');
    if (pizza) total += pizza.basePrice[dough][parseInt(size)] * cnt;
    count += cnt;
  }
  return { total, count };
}

function updateCartUI() {
  const { total, count } = getCartTotal();
  dom.cartPrice.textContent = `${total.toLocaleString('ru-RU')} ₽`;
  dom.cartCount.textContent = count;
}

/* ============================================================
   FILTER & SORT
   ============================================================ */
function getFilteredSorted() {
  let list = PIZZAS.filter(p =>
    state.activeCategory === 'all' || p.category === state.activeCategory
  );

  switch (state.activeSort) {
    case 'popular': list = [...list].sort((a, b) => b.popularity - a.popularity); break;
    case 'price':   list = [...list].sort((a, b) => getPrice(a) - getPrice(b));   break;
    case 'alpha':   list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru')); break;
  }
  return list;
}

/* ============================================================
   BUILD CARD
   ============================================================ */
function buildCard(pizza) {
  const s     = state.cards[pizza.id];
  const price = getPrice(pizza);

  // Подсчитываем суммарное кол-во этой пиццы в корзине (по всем вариантам)
  const totalInCart = Object.entries(state.cart)
    .filter(([k]) => k.startsWith(`${pizza.id}-`))
    .reduce((sum, [, cnt]) => sum + cnt, 0);

  const card = document.createElement('div');
  card.className = 'pizza-card';
  card.dataset.pizzaId = pizza.id;
  card.style.animationDelay = '0ms';

  // Изображение
  const imgHtml = pizza.img
    ? `<img class="pizza-card__img" src="${pizza.img}" alt="${pizza.name}" loading="lazy" />`
    : `<div class="pizza-card__img-placeholder">
         <span class="pizza-card__img-placeholder-icon">🍕</span>
         Фото появится здесь
       </div>`;

  // Кнопки теста
  const doughHtml = `
    <div class="pizza-card__toggle" role="group" aria-label="Тип теста">
      <button
        class="pizza-card__toggle-btn ${s.dough === 'thin' ? 'pizza-card__toggle-btn--active' : ''} ${!pizza.hasThin ? 'pizza-card__toggle-btn--disabled' : ''}"
        data-dough="thin"
        ${!pizza.hasThin ? 'disabled aria-disabled="true"' : ''}
      >тонкое</button>
      <button
        class="pizza-card__toggle-btn ${s.dough === 'traditional' ? 'pizza-card__toggle-btn--active' : ''}"
        data-dough="traditional"
      >традиционное</button>
    </div>`;

  // Кнопки размеров
  const sizesHtml = `
    <div class="pizza-card__sizes" role="group" aria-label="Размер пиццы">
      ${pizza.sizes.map(sz => `
        <button
          class="pizza-card__size-btn ${s.size === sz ? 'pizza-card__size-btn--active' : ''}"
          data-size="${sz}"
        >${sz} см.</button>
      `).join('')}
    </div>`;

  // Счётчик на кнопке добавить
  const counterHtml = `
    <span class="pizza-card__add-counter ${totalInCart > 0 ? 'pizza-card__add-counter--visible' : ''}"
          id="counter-${pizza.id}">
      ${totalInCart}
    </span>`;

  card.innerHTML = `
    <div class="pizza-card__img-wrap">${imgHtml}</div>
    <h3 class="pizza-card__name">${pizza.name}</h3>
    <div class="pizza-card__options">
      ${doughHtml}
      ${sizesHtml}
    </div>
    <div class="pizza-card__footer">
      <span class="pizza-card__price">
        <span class="pizza-card__price-label">от</span>
        ${price.toLocaleString('ru-RU')} ₽
      </span>
      <button class="pizza-card__add-btn" aria-label="Добавить ${pizza.name} в корзину">
        <span class="pizza-card__add-btn-plus">+</span>
        Добавить
        ${counterHtml}
      </button>
    </div>
  `;

  // ---- EVENTS ----

  // Тест тонкое / традиционное
  card.querySelectorAll('.pizza-card__toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      state.cards[pizza.id].dough = btn.dataset.dough;
      refreshCard(pizza);
    });
  });

  // Размер
  card.querySelectorAll('.pizza-card__size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cards[pizza.id].size = parseInt(btn.dataset.size);
      refreshCard(pizza);
    });
  });

  // Добавить в корзину
  card.querySelector('.pizza-card__add-btn').addEventListener('click', () => {
    const key = getCartKey(pizza.id);
    state.cart[key] = (state.cart[key] || 0) + 1;
    updateCartUI();
    refreshCard(pizza);
  });

  return card;
}

/* Перерисовать одну карточку на месте */
function refreshCard(pizza) {
  const old = dom.grid.querySelector(`[data-pizza-id="${pizza.id}"]`);
  if (!old) return;
  const newCard = buildCard(pizza);
  dom.grid.replaceChild(newCard, old);
}

/* ============================================================
   RENDER
   ============================================================ */
function render() {
  const list = getFilteredSorted();

  dom.title.textContent = CATEGORY_LABELS[state.activeCategory] || 'Все пиццы';
  dom.grid.innerHTML = '';

  if (list.length === 0) {
    dom.grid.innerHTML = `
      <div class="empty-state">
        <span class="empty-state__icon">🍕</span>
        В этой категории пока нет пицц
      </div>`;
    return;
  }

  list.forEach((pizza, i) => {
    const card = buildCard(pizza);
    card.style.animationDelay = `${i * 50}ms`;
    dom.grid.appendChild(card);
  });
}

/* ============================================================
   CATEGORIES
   ============================================================ */
function initCategories() {
  dom.catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dom.catBtns.forEach(b => b.classList.remove('categories__btn--active'));
      btn.classList.add('categories__btn--active');
      state.activeCategory = btn.dataset.category;
      render();
    });
  });
}

/* ============================================================
   SORT
   ============================================================ */
function initSort() {
  const SORT_LABELS = {
    popular: 'популярности',
    price:   'по цене',
    alpha:   'по алфавиту',
  };

  // Open / Close
  dom.sortTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dom.sortDropdown.classList.contains('sort__dropdown--open');
    dom.sortDropdown.classList.toggle('sort__dropdown--open', !isOpen);
    dom.sortTrigger.setAttribute('aria-expanded', !isOpen);
  });

  // Close on outside click
  document.addEventListener('click', () => {
    dom.sortDropdown.classList.remove('sort__dropdown--open');
    dom.sortTrigger.setAttribute('aria-expanded', 'false');
  });

  // Options
  dom.sortDropdown.querySelectorAll('.sort__option').forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();

      dom.sortDropdown.querySelectorAll('.sort__option')
        .forEach(o => o.classList.remove('sort__option--active'));
      opt.classList.add('sort__option--active');

      state.activeSort = opt.dataset.sort;
      dom.sortLabel.textContent = SORT_LABELS[state.activeSort];

      dom.sortDropdown.classList.remove('sort__dropdown--open');
      dom.sortTrigger.setAttribute('aria-expanded', 'false');

      render();
    });

    // Keyboard support
    opt.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') opt.click();
    });
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initCategories();
  initSort();
  render();
});