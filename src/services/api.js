const BASE_URL = 'https://fakestoreapi.com';

/**
 * Generic fetch wrapper with error handling
 */
async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

/**
 * Fetch all products
 */
export async function getProducts() {
  return fetchData('/products');
}

/**
 * Fetch a single product by ID
 */
export async function getProductById(id) {
  return fetchData(`/products/${id}`);
}

/**
 * Fetch all product categories
 */
export async function getCategories() {
  return fetchData('/products/categories');
}

/**
 * Fetch products by category
 */
export async function getProductsByCategory(category) {
  return fetchData(`/products/category/${category}`);
}
