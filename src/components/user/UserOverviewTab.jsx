import { Link } from 'react-router-dom';
import { assetUrl, formatINR } from '../../utils/format';
import { formatOrderStatus } from '../../utils/orderStatus';

export function UserOverviewTab({
  active,
  user,
  stats,
  orders,
  wishlist,
  cart,
  addresses,
  onSelectTab,
}) {
  const recentOrders = orders.slice(0, 3);
  const previewWishlist = wishlist.slice(0, 4);
  const defaultAddress =
    addresses.find((a) => a.is_default) || addresses[0] || null;
  const bagSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-overview">
      <div className="stat-row">
        <div className="stat">
          <div className="num">{stats.totalOrders}</div>
          <div className="lbl">Total Orders</div>
        </div>
        <div className="stat">
          <div className="num">{stats.wishlistCount}</div>
          <div className="lbl">Saved Wishlist</div>
        </div>
        <div className="stat">
          <div className="num">{stats.cartCount}</div>
          <div className="lbl">Items In Bag</div>
        </div>
        <div className="stat">
          <div className="num">{formatINR(stats.totalSpent)}</div>
          <div className="lbl">Total Spent</div>
        </div>
      </div>

      <div className="overview-grid">
        {/* Recent Orders Card */}
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>Recent Orders</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => onSelectTab('orders')}
            >
              View All →
            </button>
          </div>
          {recentOrders.length === 0 ? (
            <div className="card-empty">
              You haven&apos;t placed any orders yet.{' '}
              <Link to="/abayas" className="inline-link">
                Explore collection
              </Link>
            </div>
          ) : (
            <div className="compact-list">
              {recentOrders.map((o) => (
                <div className="compact-row" key={o.id}>
                  <div>
                    <div className="compact-title">Order #{o.id}</div>
                    <div className="compact-sub">
                      {o.items.length} item{o.items.length === 1 ? '' : 's'} ·{' '}
                      {new Date(o.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </div>
                  </div>
                  <div className="compact-right">
                    <span className={`status-badge ${o.status}`}>
                      {formatOrderStatus(o.status)}
                    </span>
                    <div className="compact-price">{formatINR(o.subtotal)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Wishlist & Bag Snapshot */}
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>Wishlist &amp; Bag</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => onSelectTab('wishlist')}
            >
              Manage →
            </button>
          </div>
          {previewWishlist.length === 0 && cart.length === 0 ? (
            <div className="card-empty">
              Your wishlist and bag are empty right now.{' '}
              <Link to="/" className="inline-link">
                Browse pieces
              </Link>
            </div>
          ) : (
            <>
              {previewWishlist.length > 0 && (
                <div className="mini-thumb-row">
                  {previewWishlist.map((item) => (
                    <div
                      className="mini-thumb"
                      key={item.product_id}
                      onClick={() => onSelectTab('wishlist')}
                      title={item.name}
                    >
                      <img src={assetUrl(item.image)} alt={item.name} />
                      <span>{formatINR(item.price)}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="bag-summary-bar">
                <div>
                  <strong>{stats.cartCount}</strong> item
                  {stats.cartCount === 1 ? '' : 's'} in bag
                  {cart.length > 0 && ` · ${formatINR(bagSubtotal)}`}
                </div>
                {cart.length > 0 && (
                  <Link to="/checkout" className="dash-btn primary">
                    Checkout
                  </Link>
                )}
              </div>
            </>
          )}
        </div>

        {/* Default Delivery Address */}
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>Default Address</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => onSelectTab('addresses')}
            >
              Manage →
            </button>
          </div>
          {!defaultAddress ? (
            <div className="card-empty">
              No saved delivery address yet.{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => onSelectTab('addresses')}
              >
                Add an address
              </button>
            </div>
          ) : (
            <div className="address-preview">
              <div className="address-label-row">
                <span className="addr-tag">{defaultAddress.label}</span>
                {Boolean(defaultAddress.is_default) && (
                  <span className="default-pill">Default</span>
                )}
              </div>
              <p className="addr-name">
                {defaultAddress.full_name} · {defaultAddress.phone}
              </p>
              <p className="addr-lines">
                {defaultAddress.address}
                {defaultAddress.apartment ? `, ${defaultAddress.apartment}` : ''}
                <br />
                {defaultAddress.city}, {defaultAddress.state}{' '}
                {defaultAddress.pincode}
              </p>
            </div>
          )}
        </div>

        {/* Account Details Summary */}
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>Account Details</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => onSelectTab('profile')}
            >
              Edit →
            </button>
          </div>
          <div className="details-list">
            <div>
              <span>Full Name</span>
              <strong>{user?.name}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{user?.email}</strong>
            </div>
            <div>
              <span>Phone</span>
              <strong>{user?.phone || 'Not added yet'}</strong>
            </div>
            <div>
              <span>Saved Addresses</span>
              <strong>{stats.addressCount}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
