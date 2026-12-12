import { Navigate, Route, Routes } from 'react-router-dom';
import { ScrollToHash } from './components/common/ScrollToHash';
import { CategoryPage } from './pages/CategoryPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { UserDashboardPage } from './pages/UserDashboardPage';

export function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/abayas"
          element={<CategoryPage key="abayas" categoryKey="abayas" />}
        />
        <Route
          path="/hijabs"
          element={<CategoryPage key="hijabs" categoryKey="hijabs" />}
        />
        <Route
          path="/bags"
          element={<CategoryPage key="bags" categoryKey="bags" />}
        />
        <Route
          path="/accessories"
          element={<CategoryPage key="accessories" categoryKey="accessories" />}
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        {/* User Dashboard Routes */}
        <Route
          path="/user"
          element={<UserDashboardPage initialTab="overview" />}
        />
        <Route
          path="/user/dashboard"
          element={<UserDashboardPage initialTab="overview" />}
        />
        <Route
          path="/user/orders"
          element={<UserDashboardPage initialTab="orders" />}
        />
        <Route
          path="/user/wishlist"
          element={<UserDashboardPage initialTab="wishlist" />}
        />
        <Route
          path="/user/addresses"
          element={<UserDashboardPage initialTab="addresses" />}
        />
        <Route
          path="/user/profile"
          element={<UserDashboardPage initialTab="profile" />}
        />
        <Route
          path="/user/store-admin"
          element={<UserDashboardPage initialTab="store-admin" />}
        />

        {/* Legacy path redirects */}
        <Route path="/Nazaakat.html" element={<Navigate to="/" replace />} />
        <Route path="/abayas.html" element={<Navigate to="/abayas" replace />} />
        <Route path="/hijabs.html" element={<Navigate to="/hijabs" replace />} />
        <Route path="/bags.html" element={<Navigate to="/bags" replace />} />
        <Route
          path="/accessories.html"
          element={<Navigate to="/accessories" replace />}
        />
        <Route path="/login.html" element={<Navigate to="/login" replace />} />
        <Route
          path="/checkout.html"
          element={<Navigate to="/checkout" replace />}
        />
        <Route path="/dashboard" element={<Navigate to="/user" replace />} />
        <Route path="/account" element={<Navigate to="/user" replace />} />
        <Route path="/profile" element={<Navigate to="/user/profile" replace />} />
        <Route path="/admin" element={<Navigate to="/user" replace />} />
        <Route path="/admin.html" element={<Navigate to="/user" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
