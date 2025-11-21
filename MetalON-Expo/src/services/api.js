const DEFAULT_API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://127.0.0.1:8000';

const buildUrl = path => `${DEFAULT_API_URL}${path}`;

const handleResponse = async response => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Erro ao comunicar com o servidor.');
  }

  return response.json();
};

export const Api = {
  getHealth: () => fetch(buildUrl('/health')).then(handleResponse),

  getProducts: () => fetch(buildUrl('/products')).then(handleResponse),

  getProduct: productId =>
    fetch(buildUrl(`/products/${productId}`)).then(handleResponse),

  estimateCart: cartItems =>
    fetch(buildUrl('/cart/estimate'), {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        items: cartItems.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      }),
    }).then(handleResponse),
};

export default Api;

