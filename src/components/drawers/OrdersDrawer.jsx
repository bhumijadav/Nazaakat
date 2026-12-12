import { useShop } from '../../context/ShopContext';
import { assetUrl, formatINR } from '../../utils/format';
import { formatOrderStatus, getOrderUpdateMessage } from '../../utils/orderStatus';

export function OrdersDrawer() {
  const { activeDrawer, closeDrawers, orders } = useShop();
  const isOpen = activeDrawer === 'orders';

  return (
    <div
      className={`naz-drawer${isOpen ? ' open' : ''}`}
      id="nazOrdersDrawer"
    >
      <div className="naz-drawer-head">
        <h3>My Orders</h3>
        <button
          type="button"
          className="naz-drawer-close"
          onClick={closeDrawers}
        >
          &times;
        </button>
      </div>
      <div className="naz-drawer-body" id="nazOrdersBody">
        {!orders || orders.length === 0 ? (
          <div className="naz-drawer-empty">
            You haven&apos;t placed any orders yet.
          </div>
        ) : (
          orders.map((o) => (
            <div className="naz-order-block" key={o.id}>
              <div className="order-head">
                <span>
                  Order #{o.id} ·{' '}
                  {new Date(o.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span className={`naz-order-status ${o.status}`}>
                  {formatOrderStatus(o.status)}
                </span>
              </div>
              {getOrderUpdateMessage(o) && (
                <div className="naz-order-msg">{getOrderUpdateMessage(o)}</div>
              )}
              {o.items.map((it) => (
                <div
                  className="naz-drawer-item"
                  key={`${o.id}-${it.id || it.product_id}`}
                >
                  <img src={assetUrl(it.image)} alt={it.name} />
                  <div className="naz-drawer-item-info">
                    <h4>{it.name}</h4>
                    <div className="meta">
                      {[it.color, it.size].filter(Boolean).join(' · ')} · Qty{' '}
                      {it.qty}
                    </div>
                    <div className="price">{formatINR(it.price)}</div>
                  </div>
                </div>
              ))}
              <div
                style={{
                  textAlign: 'right',
                  fontFamily: "'Cormorant Garamond',serif",
                  color: '#2A241D',
                  marginTop: '.4em',
                }}
              >
                Total: {formatINR(o.subtotal)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
