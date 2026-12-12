import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ChangePasswordModal } from '../components/admin/ChangePasswordModal';
import { Logo } from '../components/common/Logo';
import { Toast } from '../components/common/Toast';
import { StoreAdminTab } from '../components/user/StoreAdminTab';
import { UserAddressesTab } from '../components/user/UserAddressesTab';
import { UserLoginScreen } from '../components/user/UserLoginScreen';
import { UserOrdersTab } from '../components/user/UserOrdersTab';
import { UserOverviewTab } from '../components/user/UserOverviewTab';
import { UserProfileBanner } from '../components/user/UserProfileBanner';
import { UserProfileTab } from '../components/user/UserProfileTab';
import { UserWishlistTab } from '../components/user/UserWishlistTab';
import { useShop } from '../context/ShopContext';
import {
  computeSampleStats,
  createSampleDashboardData,
} from '../data/sampleDashboard';
import { api } from '../services/api';
import './UserDashboardPage.css';

const TAB_ROUTES = {
  overview: '/user',
  orders: '/user/orders',
  wishlist: '/user/wishlist',
  addresses: '/user/addresses',
  profile: '/user/profile',
  'store-admin': '/user/store-admin',
};

export function UserDashboardPage({ initialTab = 'overview' }) {
  const {
    user,
    ready,
    setUser,
    refreshSession,
    logout,
    moveWishToCart,
    removeFromWishlist,
    setCartQty,
    removeFromCart,
    showToast,
  } = useShop();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const previewParam =
    searchParams.get('preview') === '1' ||
    searchParams.get('preview') === 'true' ||
    searchParams.get('demo') === '1';

  const [previewMode, setPreviewMode] = useState(previewParam);
  const [sampleData, setSampleData] = useState(() =>
    createSampleDashboardData()
  );

  const [activeTab, setActiveTab] = useState(initialTab);
  const [dashboardData, setDashboardData] = useState(null);
  const [loadingDash, setLoadingDash] = useState(false);
  const [pwModalOpen, setPwModalOpen] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (previewParam) setPreviewMode(true);
  }, [previewParam]);

  useEffect(() => {
    document.title = 'My Account — Nazaakat by Saniya';
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoadingDash(true);
    const data = await api.getUserDashboard();
    setLoadingDash(false);
    if (data.ok) {
      setDashboardData(data);
      if (data.user) setUser(data.user);
    }
  }, [setUser]);

  useEffect(() => {
    if (previewMode) return;
    if (!ready) return;
    if (user) {
      loadDashboard();
    } else {
      setDashboardData(null);
    }
  }, [ready, user?.id, previewMode, loadDashboard]);

  const startPreview = () => {
    setSampleData(createSampleDashboardData());
    setPreviewMode(true);
    showToast('Opened temporary frontend preview');
  };

  const exitPreview = () => {
    setPreviewMode(false);
    if (previewParam) {
      setSearchParams({});
    }
  };

  const handleSelectTab = (tabKey) => {
    setActiveTab(tabKey);
    const target = TAB_ROUTES[tabKey];
    if (target) {
      navigate(previewMode ? `${target}?preview=1` : target);
    }
  };

  const handleSaveProfile = async (payload) => {
    if (previewMode) {
      setSampleData((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          name: payload.name,
          phone: payload.phone,
          bio: payload.bio,
          profile_image: payload.profile_image,
        },
      }));
      showToast('Profile updated (preview)');
      return { ok: true };
    }

    const res = await api.updateUserProfile(payload);
    if (res.ok) {
      setUser(res.user);
      setDashboardData((prev) =>
        prev ? { ...prev, user: res.user } : prev
      );
      showToast('Profile updated');
    }
    return res;
  };

  const handleUpdateAvatar = async (dataUrl) => {
    if (!activeUser) return;
    await handleSaveProfile({
      name: activeUser.name,
      phone: activeUser.phone || '',
      bio: activeUser.bio || '',
      profile_image: dataUrl,
    });
  };

  const handleAddAddress = async (payload) => {
    if (previewMode) {
      setSampleData((prev) => {
        const makeDef = payload.is_default || prev.addresses.length === 0;
        const base = makeDef
          ? prev.addresses.map((a) => ({ ...a, is_default: 0 }))
          : prev.addresses;
        return {
          ...prev,
          addresses: [
            {
              ...payload,
              id: Date.now(),
              is_default: makeDef ? 1 : 0,
            },
            ...base,
          ],
        };
      });
      showToast('Address saved (preview)');
      return true;
    }

    const res = await api.addUserAddress(payload);
    if (res.ok) {
      await loadDashboard();
      showToast('Address saved');
      return true;
    }
    window.alert(res.error || 'Could not save address.');
    return false;
  };

  const handleUpdateAddress = async (id, payload) => {
    if (previewMode) {
      setSampleData((prev) => ({
        ...prev,
        addresses: prev.addresses.map((a) => {
          if (a.id === id) {
            return {
              ...a,
              ...payload,
              is_default:
                payload.is_default !== undefined
                  ? payload.is_default
                    ? 1
                    : 0
                  : a.is_default,
            };
          }
          return payload.is_default ? { ...a, is_default: 0 } : a;
        }),
      }));
      showToast('Address updated (preview)');
      return true;
    }

    const res = await api.updateUserAddress(id, payload);
    if (res.ok) {
      await loadDashboard();
      showToast('Address updated');
      return true;
    }
    window.alert(res.error || 'Could not update address.');
    return false;
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm('Remove this saved address?')) return;
    if (previewMode) {
      setSampleData((prev) => {
        const remaining = prev.addresses.filter((a) => a.id !== id);
        if (remaining.length > 0 && !remaining.some((a) => a.is_default)) {
          remaining[0] = { ...remaining[0], is_default: 1 };
        }
        return { ...prev, addresses: remaining };
      });
      showToast('Address removed (preview)');
      return;
    }

    const res = await api.deleteUserAddress(id);
    if (res.ok) {
      await loadDashboard();
      showToast('Address removed');
    } else {
      window.alert(res.error || 'Could not remove address.');
    }
  };

  const handleMoveToBag = async (productId) => {
    if (previewMode) {
      setSampleData((prev) => {
        const target = prev.wishlist.find((i) => i.product_id === productId);
        if (!target) return prev;
        const existing = prev.cart.find((i) => i.product_id === productId);
        const nextCart = existing
          ? prev.cart.map((i) =>
              i.product_id === productId ? { ...i, qty: i.qty + 1 } : i
            )
          : [
              ...prev.cart,
              {
                ...target,
                qty: 1,
                color: 'Default',
                size: 'Standard',
              },
            ];
        return {
          ...prev,
          wishlist: prev.wishlist.filter((i) => i.product_id !== productId),
          cart: nextCart,
        };
      });
      showToast('Moved to bag (preview)');
      return;
    }

    await moveWishToCart(productId);
    await loadDashboard();
    showToast('Moved to bag');
  };

  const handleRemoveWish = async (productId) => {
    if (previewMode) {
      setSampleData((prev) => ({
        ...prev,
        wishlist: prev.wishlist.filter((i) => i.product_id !== productId),
      }));
      return;
    }

    await removeFromWishlist(productId);
    await loadDashboard();
  };

  const handleUpdateBagQty = async (productId, qty) => {
    if (previewMode) {
      const nextQty = Math.max(1, qty);
      setSampleData((prev) => ({
        ...prev,
        cart: prev.cart.map((i) =>
          i.product_id === productId ? { ...i, qty: nextQty } : i
        ),
      }));
      return;
    }

    await setCartQty(productId, qty);
    await loadDashboard();
  };

  const handleRemoveBag = async (productId) => {
    if (previewMode) {
      setSampleData((prev) => ({
        ...prev,
        cart: prev.cart.filter((i) => i.product_id !== productId),
      }));
      return;
    }

    await removeFromCart(productId);
    await loadDashboard();
  };

  const isAuthenticated = Boolean(user) && !previewMode;
  const showDashboard = previewMode || isAuthenticated;

  const activeUser = previewMode
    ? sampleData.user
    : dashboardData?.user || user;
  const orders = previewMode
    ? sampleData.orders
    : dashboardData?.orders || [];
  const wishlist = previewMode
    ? sampleData.wishlist
    : dashboardData?.wishlist || [];
  const cart = previewMode ? sampleData.cart : dashboardData?.cart || [];
  const addresses = previewMode
    ? sampleData.addresses
    : dashboardData?.addresses || [];
  const stats = previewMode
    ? computeSampleStats(sampleData)
    : dashboardData?.stats || {
        totalOrders: 0,
        wishlistCount: 0,
        cartCount: 0,
        addressCount: 0,
        totalSpent: 0,
      };

  return (
    <div className="user-dashboard-page">
      <header>
        <Logo to="/" bold subtitle="My Account" />
        <div id="whoBar">
          <Link to="/">Back to Shop</Link>
          {previewMode ? (
            <button type="button" onClick={exitPreview}>
              Exit Preview
            </button>
          ) : (
            activeUser && (
              <>
                <span className="who-text">
                  Signed in as <strong>{activeUser.name}</strong>
                </span>
                <button type="button" id="logoutBtn" onClick={logout}>
                  Sign Out
                </button>
              </>
            )
          )}
        </div>
      </header>

      {!showDashboard && ready && (
        <UserLoginScreen
          onSuccess={async () => {
            await refreshSession();
            await loadDashboard();
          }}
          onStartPreview={startPreview}
        />
      )}

      {showDashboard && activeUser && (
        <div id="dashboard">
          {previewMode && (
            <div className="preview-banner">
              <span>
                <strong>Temporary Frontend Preview</strong> — showing sample
                user data (orders, wishlist, bag, addresses &amp; profile)
                without backend login.
              </span>
              <button type="button" className="dash-btn" onClick={exitPreview}>
                Switch to Real Login
              </button>
            </div>
          )}

          <UserProfileBanner
            user={activeUser}
            onUpdateAvatar={handleUpdateAvatar}
            onOpenPasswordModal={() => setPwModalOpen(true)}
            onNavigateTab={handleSelectTab}
          />

          <div className="tabs">
            <button
              type="button"
              className={activeTab === 'overview' ? 'active' : ''}
              onClick={() => handleSelectTab('overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className={activeTab === 'orders' ? 'active' : ''}
              onClick={() => handleSelectTab('orders')}
            >
              Orders ({stats.totalOrders})
            </button>
            <button
              type="button"
              className={activeTab === 'wishlist' ? 'active' : ''}
              onClick={() => handleSelectTab('wishlist')}
            >
              Wishlist &amp; Bag ({stats.wishlistCount})
            </button>
            <button
              type="button"
              className={activeTab === 'addresses' ? 'active' : ''}
              onClick={() => handleSelectTab('addresses')}
            >
              Addresses ({stats.addressCount})
            </button>
            <button
              type="button"
              className={activeTab === 'profile' ? 'active' : ''}
              onClick={() => handleSelectTab('profile')}
            >
              Profile
            </button>
            {!previewMode && activeUser.role === 'admin' && (
              <button
                type="button"
                className={activeTab === 'store-admin' ? 'active' : ''}
                onClick={() => handleSelectTab('store-admin')}
              >
                Store Admin
              </button>
            )}
          </div>

          {!previewMode && loadingDash && !dashboardData ? (
            <div className="empty-state">Loading your account…</div>
          ) : (
            <>
              <UserOverviewTab
                active={activeTab === 'overview'}
                user={activeUser}
                stats={stats}
                orders={orders}
                wishlist={wishlist}
                cart={cart}
                addresses={addresses}
                onSelectTab={handleSelectTab}
              />
              <UserOrdersTab
                active={activeTab === 'orders'}
                orders={orders}
              />
              <UserWishlistTab
                active={activeTab === 'wishlist'}
                wishlist={wishlist}
                cart={cart}
                onMoveToBag={handleMoveToBag}
                onRemoveWish={handleRemoveWish}
                onUpdateCartQty={handleUpdateBagQty}
                onRemoveCart={handleRemoveBag}
              />
              <UserAddressesTab
                active={activeTab === 'addresses'}
                addresses={addresses}
                defaultName={activeUser.name}
                defaultPhone={activeUser.phone}
                onAddAddress={handleAddAddress}
                onUpdateAddress={handleUpdateAddress}
                onDeleteAddress={handleDeleteAddress}
              />
              <UserProfileTab
                active={activeTab === 'profile'}
                user={activeUser}
                onSaveProfile={handleSaveProfile}
                onOpenPasswordModal={() => setPwModalOpen(true)}
              />
              {!previewMode && activeUser.role === 'admin' && (
                <StoreAdminTab active={activeTab === 'store-admin'} />
              )}
            </>
          )}
        </div>
      )}

      <ChangePasswordModal
        open={pwModalOpen}
        onClose={() => setPwModalOpen(false)}
        previewMode={previewMode}
      />
      <Toast />
    </div>
  );
}
