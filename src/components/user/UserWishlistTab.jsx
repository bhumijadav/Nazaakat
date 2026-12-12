import { Link } from 'react-router-dom';
import { assetUrl, formatINR } from '../../utils/format';

export function UserWishlistTab({
  active,
  wishlist,
  cart,
  onMoveToBag,
  onRemoveWish,
  onUpdateCartQty,
  onRemoveCart,
}) {
  const bagSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-wishlist">
      <div className="section-subhead">
        <h2>Saved Wishlist ({wishlist.length})</h2>
        <Link to="/" className="inline-link">
          Continue shopping →
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          Your wishlist is empty. Tap the heart on any piece to save it here.
        </div>
      ) : (
        <div className="wish-grid">
          {wishlist.map((it) => (
            <div className="wish-card" key={it.product_id}>
              <div className="wish-img-wrap">
                <img src={assetUrl(it.image)} alt={it.name} />
              </div>
              <div className="wish-body">
                <div className="wish-cat">{it.category || 'Nazaakat'}</div>
                <h4>{it.name}</h4>
                <div className="wish-price">{formatINR(it.price)}</div>
                <div className="wish-actions">
                  <button
                    type="button"
                    className="dash-btn primary"
                    onClick={() => onMoveToBag(it.product_id)}
                  >
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    className="dash-btn"
                    onClick={() => onRemoveWish(it.product_id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Current Shopping Bag section */}
      <div className="section-subhead" style={{ marginTop: '2.4em' }}>
        <h2>
          Your Bag ({cart.reduce((s, i) => s + i.qty, 0)})
        </h2>
        {cart.length > 0 && (
          <Link to="/checkout" className="dash-btn primary">
            Proceed to Checkout ({formatINR(bagSubtotal)})
          </Link>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="empty-state" style={{ padding: '2.2em 1em' }}>
          Your shopping bag is currently empty.
        </div>
      ) : (
        <div className="bag-list">
          {cart.map((it) => (
            <div className="bag-row-card" key={it.product_id}>
              <img src={assetUrl(it.image)} alt={it.name} />
              <div className="bag-row-info">
                <h4>{it.name}</h4>
                <div className="meta">
                  {[it.category, it.color, it.size].filter(Boolean).join(' · ')}
                </div>
                <div className="bag-row-controls">
                  <div className="qty-box">
                    <button
                      type="button"
                      onClick={() => onUpdateCartQty(it.product_id, it.qty - 1)}
                    >
                      &minus;
                    </button>
                    <span>{it.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateCartQty(it.product_id, it.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onRemoveCart(it.product_id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="bag-row-price">
                {formatINR(it.price * it.qty)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
