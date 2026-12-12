import { useShop } from '../../context/ShopContext';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { CartDrawer } from './CartDrawer';
import { OrdersDrawer } from './OrdersDrawer';
import { WishlistDrawer } from './WishlistDrawer';

export function ShopDrawers() {
  const { activeDrawer, closeDrawers } = useShop();

  useEscapeKey(closeDrawers, Boolean(activeDrawer));

  return (
    <>
      <div
        className={`naz-drawer-overlay${activeDrawer ? ' open' : ''}`}
        id="nazDrawerOverlay"
        onClick={closeDrawers}
      />
      <CartDrawer />
      <WishlistDrawer />
      <OrdersDrawer />
    </>
  );
}
