import { useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl, formatINR } from '../../utils/format';
import {
  formatOrderStatus,
  formatPaymentStatus,
  getOrderUpdateMessage,
} from '../../utils/orderStatus';

const FILTERS = ['all', 'in_process', 'pending', 'accepted', 'out_for_delivery', 'delivered'];

export function UserOrdersTab({ active, orders }) {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-orders">
      <div className="filter-row">
        {FILTERS.map((f) => {
          const count =
            f === 'all'
              ? orders.length
              : orders.filter((o) => o.status === f).length;
          return (
            <button
              key={f}
              type="button"
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : formatOrderStatus(f)} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          {orders.length === 0 ? (
            <>
              You haven&apos;t placed any orders yet.{' '}
              <Link to="/" className="inline-link">
                Explore the collection →
              </Link>
            </>
          ) : (
            `No ${formatOrderStatus(filter).toLowerCase()} orders found.`
          )}
        </div>
      ) : (
        filtered.map((o) => {
          const statusMsg = getOrderUpdateMessage(o);
          return (
            <div className="order-card" key={o.id}>
              <div className="order-top">
                <div>
                  <h3>Order #{o.id}</h3>
                  <div className="meta">
                    {new Date(o.created_at).toLocaleString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                <span className={`status-badge ${o.status}`}>
                  {formatOrderStatus(o.status)}
                </span>
              </div>

              {statusMsg && (
                <div className={`order-status-note ${o.status}`}>
                  {statusMsg}
                </div>
              )}

              <div className="meta" style={{ marginBottom: '.9em', lineHeight: 1.65 }}>
                <strong style={{ color: 'var(--charcoal)' }}>Deliver to:</strong>{' '}
                {o.ship_name || '—'}
                {o.ship_phone ? `, ${o.ship_phone}` : ''}
                <br />
                {o.ship_address || ''}
                {o.ship_apartment ? `, ${o.ship_apartment}` : ''},{' '}
                {o.ship_city || ''}, {o.ship_state || ''} {o.ship_pincode || ''}
                <br />
                <strong style={{ color: 'var(--charcoal)' }}>Payment:</strong>{' '}
                {(o.payment_method || 'cod').toUpperCase()} ·{' '}
                {formatPaymentStatus(o)}
                {o.upi_txn_id ? ` · Txn ID: ${o.upi_txn_id}` : ''}
              </div>

              {o.upi_screenshot && (
                <div className="upi-proof-strip">
                  <img
                    src={o.upi_screenshot}
                    alt={`UPI receipt for order ${o.id}`}
                  />
                  <span>UPI payment screenshot attached</span>
                </div>
              )}

              <div className="order-items">
                {o.items.map((it) => (
                  <div
                    className="order-item-row order-item-row--with-img"
                    key={`${o.id}-${it.id || it.product_id}`}
                  >
                    <div className="order-item-left">
                      {it.image && (
                        <img
                          src={assetUrl(it.image)}
                          alt={it.name}
                          className="order-item-thumb"
                        />
                      )}
                      <div>
                        <div className="name">{it.name}</div>
                        <div className="sub">
                          {[it.color, it.size].filter(Boolean).join(' · ')} · Qty{' '}
                          {it.qty}
                        </div>
                      </div>
                    </div>
                    <span className="order-item-price">
                      {formatINR(it.price * it.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="order-top"
                style={{ marginTop: '.85em', marginBottom: 0, alignItems: 'center' }}
              >
                <div className="order-total">Total: {formatINR(o.subtotal)}</div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
