import { useState } from 'react';
import { Toast } from '../common/Toast';
import { ShopDrawers } from '../drawers/ShopDrawers';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { SearchOverlay } from './SearchOverlay';

export function ShopLayout({ children, className = '' }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className={`shop-shell ${className}`.trim()}>
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
      {children}
      <Footer />
      <ShopDrawers />
      <Toast />
    </div>
  );
}
