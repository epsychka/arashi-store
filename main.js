// 1. Инициализация Supabase (ВСТАВЬ СВОИ ДАННЫЕ)
const SUPABASE_URL = 'https://inzdgctaxupwrpyxqgef.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_VfC2-K-mPHiLInNA73ISxA_H9JYWXrG';
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Функция загрузки товаров из БД и рендера в каталог
async function fetchProducts() {
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;

  const { data: products, error } = await _supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return;
  }

  // Очищаем сетку
  productGrid.innerHTML = '';

  // Если товаров нет
  if (products.length === 0) {
    productGrid.innerHTML = '<p style="color: var(--muted)">no products available</p>';
    return;
  }

  // Отрисовываем каждый товар из БД
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card product-card';
    card.onclick = () => openModal(product);

    card.innerHTML = `
      <img src="${product.image_url || 'https://via.placeholder.com/400x500'}" alt="${product.title}" class="product-card__img">
      <div class="product-card__body">
        <h4 class="card__title">${product.title}</h4>
        <div class="product-card__price">${product.price}</div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// Загружаем товары при старте
document.addEventListener('DOMContentLoaded', fetchProducts);