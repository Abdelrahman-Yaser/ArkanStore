import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
})

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token')
      window.location.href = '/auth/login'
    }
    return Promise.reject(err)
  }
)

export default api

// Auth
export const authApi = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
}

// Products
export const productsApi = {
  getAll: (params?: any) => api.get('/products', { params }),
  getOne: (slug: string) => api.get(`/products/${slug}`),
  getFeatured: () => api.get('/products/featured'),
  create: (data: any) => api.post('/products', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
}

// Categories
export const categoriesApi = {
  getAll: () => api.get('/categories'),
  getOne: (slug: string) => api.get(`/categories/${slug}`),
  create: (data: any) => api.post('/categories', data),
  update: (id: string, data: any) => api.put(`/categories/${id}`, data),
  delete: (id: string) => api.delete(`/categories/${id}`),
}

// Cart
export const cartApi = {
  get: () => api.get('/cart'),
  add: (productId: string, quantity = 1) => api.post('/cart', { productId, quantity }),
  update: (productId: string, quantity: number) => api.put(`/cart/${productId}`, { quantity }),
  remove: (productId: string) => api.delete(`/cart/${productId}`),
  clear: () => api.delete('/cart'),
  getWishlist: () => api.get('/cart/wishlist'),
  toggleWishlist: (productId: string) => api.post(`/cart/wishlist/${productId}`),
}

// Orders
export const ordersApi = {
  create: (data: any) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getOne: (id: string) => api.get(`/orders/${id}`),
  adminGetAll: (params?: any) => api.get('/orders/admin/all', { params }),
  adminStats: () => api.get('/orders/admin/stats'),
  adminUpdateStatus: (id: string, status: string) => api.put(`/orders/admin/${id}/status`, { status }),
}

// Users
export const usersApi = {
  updateProfile: (data: any) => api.put('/users/profile', data),
  adminGetAll: (params?: any) => api.get('/users/admin/all', { params }),
}
