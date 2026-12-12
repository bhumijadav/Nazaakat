import { useShop } from '../../context/ShopContext';
import { assetUrl, formatINR } from '../../utils/format';

export function WishlistDrawer() {
  const {
    activeDrawer,
    closeDrawers,
    wishlist,
    moveWishToCart,
    removeFromWishlist,
  } = useShop();

  const isOpen = activeDrawer === 'wishlist';

  return (
    <div
      className={`naz-drawer${isOpen ? ' open' : ''}`}
      id="nazWishDrawer"
    >
      <div className="naz-drawer-head">
        <h3>Your Wishlist</h3>
        <button
          type="button"
          className="naz-drawer-close"
          onClick={closeDrawers}
        >
          &times;
        </button>
      </div>
      <div className="naz-drawer-body" id="nazWishBody">
        {wishlist.length === 0 ? (
          <div className="naz-drawer-empty">
            Your wishlist is empty.
            <br />
            Tap the heart on any piece to save it here.
          </div>
        ) : (
          wishlist.map((it) => (
            <div className="naz-drawer-item" key={it.product_id}>
              <img src={assetUrl(it.image)} alt={it.name} />
              <div className="naz-drawer-item-info">
                <h4>{it.name}</h4>
                <div className="price">{formatINR(it.price)}</div>
                <div>
                  <button
                    type="button"
                    className="naz-move"
                    onClick={() => moveWishToCart(it.product_id)}
                  >
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    className="naz-remove"
                    onClick={() => removeFromWishlist(it.product_id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
