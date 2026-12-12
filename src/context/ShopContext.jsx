import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const ShopContext = createContext(null);
const REDIRECT_KEY = 'naz_redirect_v1';

export function ShopProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ready, setReady] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState(null); // 'cart' | 'wishlist' | 'orders' | null
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const refreshCart = useCallback(async (activeUser) => {
    if (!activeUser) {
      setCart([]);
      return [];
    }
    const data = await api.getCart();
    const items = data.items || [];
    setCart(items);
    return items;
  }, []);

  const refreshWishlist = useCallback(async (activeUser) => {
    if (!activeUser) {
      setWishlist([]);
      return [];
    }
    const data = await api.getWishlist();
    const items = data.items || [];
    setWishlist(items);
    return items;
  }, []);

  const refreshSession = useCallback(async () => {
    const data = await api.me();
    const currentUser = data.user || null;
    setUser(currentUser);
    if (currentUser) {
      await Promise.all([refreshCart(currentUser), refreshWishlist(currentUser)]);
    } else {
      setCart([]);
      setWishlist([]);
    }
    setReady(true);
    return currentUser;
  }, [refreshCart, refreshWishlist]);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    document.body.style.overflow = activeDrawer ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDrawer]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  const consumeRedirect = useCallback(() => {
    const target = localStorage.getItem(REDIRECT_KEY);
    localStorage.removeItem(REDIRECT_KEY);
    return target;
  }, []);

  const requireLogin = useCallback(
    async (message) => {
      let currentUser = user;
      if (!ready) {
        currentUser = await refreshSession();
      }
      if (currentUser) return true;
      const goLogin = window.confirm(
        `${message || 'Please sign in to continue.'}\n\nGo to the login page now?`
      );
      if (goLogin) {
        localStorage.setItem(REDIRECT_KEY, location.pathname || '/');
        navigate('/login');
      }
      return false;
    },
    [user, ready, refreshSession, location.pathname, navigate]
  );

  const register = useCallback(
    async (payload) => {
      const data = await api.register(payload);
      if (data.ok) {
        setUser(data.user);
        await Promise.all([refreshCart(data.user), refreshWishlist(data.user)]);
      }
      return data;
    },
    [refreshCart, refreshWishlist]
  );

  const login = useCallback(
    async (payload) => {
      const data = await api.login(payload);
      if (data.ok) {
        setUser(data.user);
        await Promise.all([refreshCart(data.user), refreshWishlist(data.user)]);
      }
      return data;
    },
    [refreshCart, refreshWishlist]
  );

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setActiveDrawer(null);
    navigate('/');
  }, [navigate]);

  const resetPassword = useCallback(async (payload) => {
    return api.forgotPassword(payload);
  }, []);

  const sendEmailOtp = useCallback(async (email) => {
    return api.sendEmailOtp(email);
  }, []);

  const verifyEmailOtp = useCallback(async (payload) => {
    return api.verifyEmailOtp(payload);
  }, []);

  const closeDrawers = useCallback(() => {
    setActiveDrawer(null);
  }, []);

  const openCart = useCallback(async () => {
    if (!(await requireLogin('Please sign in to view your bag.'))) return;
    setActiveDrawer('cart');
  }, [requireLogin]);

  const openWishlist = useCallback(async () => {
    if (!(await requireLogin('Please sign in to view your wishlist.'))) return;
    setActiveDrawer('wishlist');
  }, [requireLogin]);

  const openOrders = useCallback(async () => {
    if (!(await requireLogin('Please sign in to view your orders.'))) return;
    const data = await api.getOrders();
    setOrders(data.orders || []);
    setActiveDrawer('orders');
  }, [requireLogin]);

  const addToCart = useCallback(
    async (item) => {
      if (
        !(await requireLogin(
          'Please sign in or create a free account to add items to your bag.'
        ))
      ) {
        return false;
      }
      const data = await api.addToCart(item);
      if (data.ok) {
        setCart(data.items || []);
        setActiveDrawer('cart');
        return true;
      }
      if (data.error) window.alert(data.error);
      return false;
    },
    [requireLogin]
  );

  const removeFromCart = useCallback(async (productId) => {
    const data = await api.removeFromCart(productId);
    if (data.ok) setCart(data.items || []);
  }, []);

  const setCartQty = useCallback(async (productId, qty) => {
    const data = await api.updateCartQty(productId, Math.max(1, qty));
    if (data.ok) setCart(data.items || []);
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.some((i) => i.product_id === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    async (item) => {
      if (
        !(await requireLogin(
          'Please sign in or create a free account to save items to your wishlist.'
        ))
      ) {
        return false;
      }
      const data = await api.toggleWishlist(item);
      if (data.ok) {
        setWishlist(data.items || []);
        return data.added;
      }
      return false;
    },
    [requireLogin]
  );

  const removeFromWishlist = useCallback(async (productId) => {
    const data = await api.removeFromWishlist(productId);
    if (data.ok) setWishlist(data.items || []);
  }, []);

  const moveWishToCart = useCallback(
    async (productId) => {
      const it = wishlist.find((i) => i.product_id === productId);
      if (!it) return;
      const added = await addToCart({
        productId: it.product_id,
        id: it.product_id,
        name: it.name,
        image: it.image,
        price: it.price,
        category: it.category,
        qty: 1,
      });
      if (added) {
        const data = await api.removeFromWishlist(productId);
        if (data.ok) setWishlist(data.items || []);
      }
    },
    [wishlist, addToCart]
  );

  const checkout = useCallback(async (payload = {}) => {
    const data = await api.checkout(payload);
    if (data.ok) setCart([]);
    return data;
  }, []);

  const value = {
    user,
    cart,
    wishlist,
    orders,
    ready,
    activeDrawer,
    toastMessage,
    toastVisible,
    showToast,
    setUser,
    refreshSession,
    refreshCart: () => refreshCart(user),
    refreshWishlist: () => refreshWishlist(user),
    register,
    login,
    logout,
    resetPassword,
    sendEmailOtp,
    verifyEmailOtp,
    requireLogin,
    consumeRedirect,
    openCart,
    openWishlist,
    openOrders,
    closeDrawers,
    addToCart,
    removeFromCart,
    setCartQty,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    moveWishToCart,
    checkout,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
