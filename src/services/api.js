async function request(path, options = {}) {
  try {
    const res = await fetch(path, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    let data = {};
    try {
      data = await res.json();
    } catch {
      /* empty response body */
    }
    if (!res.ok && res.status >= 500 && data.ok === undefined) {
      return { ok: false, offline: true };
    }
    return data;
  } catch {
    return { ok: false, offline: true };
  }
}

export const api = {
  // Auth
  me: () => request('/api/me'),
  sendEmailOtp: (email) =>
    request('/api/send-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  verifyEmailOtp: ({ email, otp }) =>
    request('/api/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    }),
  login: (payload) =>
    request('/api/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) =>
    request('/api/register', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/api/logout', { method: 'POST' }),
  forgotPassword: (payload) =>
    request('/api/forgot-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // User Dashboard
  getUserDashboard: () => request('/api/user/dashboard'),
  updateUserProfile: (payload) =>
    request('/api/user/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  userChangePassword: (payload) =>
    request('/api/user/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getUserAddresses: () => request('/api/user/addresses'),
  addUserAddress: (payload) =>
    request('/api/user/addresses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateUserAddress: (id, payload) =>
    request(`/api/user/addresses/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteUserAddress: (id) =>
    request(`/api/user/addresses/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  // Cart
  getCart: () => request('/api/cart'),
  addToCart: (item) =>
    request('/api/cart', { method: 'POST', body: JSON.stringify(item) }),
  updateCartQty: (productId, qty) =>
    request(`/api/cart/${encodeURIComponent(productId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ qty }),
    }),
  removeFromCart: (productId) =>
    request(`/api/cart/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    }),

  // Wishlist
  getWishlist: () => request('/api/wishlist'),
  toggleWishlist: (item) =>
    request('/api/wishlist/toggle', {
      method: 'POST',
      body: JSON.stringify(item),
    }),
  removeFromWishlist: (productId) =>
    request(`/api/wishlist/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    }),

  // Orders & Checkout
  checkout: (payload) =>
    request('/api/checkout', { method: 'POST', body: JSON.stringify(payload) }),
  getOrders: () => request('/api/orders'),

  // Admin role tools
  adminMe: () => request('/api/admin/me'),
  adminOrders: () => request('/api/admin/orders'),
  adminUpdateOrderStatus: (id, payload) =>
    request(`/api/admin/orders/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(typeof payload === 'string' ? { status: payload } : payload),
    }),
  adminCustomers: () => request('/api/admin/customers'),
  adminDeliveryLocations: () => request('/api/admin/delivery-locations'),
};
