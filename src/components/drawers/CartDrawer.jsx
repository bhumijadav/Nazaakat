import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { assetUrl, formatINR } from '../../utils/format';

export function CartDrawer() {
  const {
    activeDrawer,
    closeDrawers,
    cart,
    setCartQty,
    removeFromCart,
  } = useShop();
  const navigate = useNavigate();

  const isOpen = activeDrawer === 'cart';
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      className={`naz-drawer${isOpen ? ' open' : ''}`}
      id="nazCartDrawer"
    >
      <div className="naz-drawer-head">
        <h3>Your Bag</h3>
        <button
          type="button"
          className="naz-drawer-close"
          onClick={closeDrawers}
        >
          &times;
        </button>
      </div>
      <div className="naz-drawer-body" id="nazCartBody">
        {cart.length === 0 ? (
          <div className="naz-drawer-empty">
            Your bag is empty.
            <br />
            Start adding pieces you love.
          </div>
        ) : (
          cart.map((it) => (
            <div className="naz-drawer-item" key={it.product_id}>
              <img src={assetUrl(it.image)} alt={it.name} />
              <div className="naz-drawer-item-info">
                <h4>{it.name}</h4>
                <div className="meta">
                  {[it.color, it.size].filter(Boolean).join(' · ')}
                </div>
                <div className="price">{formatINR(it.price)}</div>
                <div className="naz-qty">
                  <button
                    type="button"
                    onClick={() => setCartQty(it.product_id, it.qty - 1)}
                  >
                    &minus;
                  </button>
                  <span>{it.qty}</span>
                  <button
                    type="button"
                    onClick={() => setCartQty(it.product_id, it.qty + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="naz-remove"
                  onClick={() => removeFromCart(it.product_id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {cart.length > 0 && (
        <div className="naz-drawer-footer" id="nazCartFooter">
          <div className="subtotal">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <button
            type="button"
            className="naz-checkout-btn"
            id="nazCheckoutBtn"
            onClick={() => {
              closeDrawers();
              navigate('/checkout');
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}
