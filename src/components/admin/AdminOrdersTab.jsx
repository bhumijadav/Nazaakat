import { useState } from 'react';
import { formatOrderStatus, formatPaymentStatus } from '../../utils/orderStatus';

const FILTERS = ['all', 'in_process', 'pending', 'accepted', 'out_for_delivery', 'delivered'];

export function AdminOrdersTab({ active, orders, onUpdateOrderStatus }) {
  const [orderFilter, setOrderFilter] = useState('all');
  const [previewShot, setPreviewShot] = useState('');

  const inProcess = orders.filter((o) => o.status === 'in_process').length;
  const pending = orders.filter((o) => o.status === 'pending').length;
  const accepted = orders.filter(
    (o) => o.status === 'accepted' || o.status === 'out_for_delivery'
  ).length;
  const delivered = orders.filter((o) => o.status === 'delivered').length;

  const filtered =
    orderFilter === 'all'
      ? orders
      : orders.filter((o) => o.status === orderFilter);

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-orders">
      <div className="stat-row" id="orderStats">
        <div className="stat">
          <div className="num">{orders.length}</div>
          <div className="lbl">Total Orders</div>
        </div>
        <div className="stat">
          <div className="num">{inProcess + pending}</div>
          <div className="lbl">Awaiting Verify / Pending</div>
        </div>
        <div className="stat">
          <div className="num">{accepted}</div>
          <div className="lbl">Verified / Dispatching</div>
        </div>
        <div className="stat">
          <div className="num">{delivered}</div>
          <div className="lbl">Delivered</div>
        </div>
      </div>

      <div className="filter-row" id="orderFilters">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={orderFilter === f ? 'active' : ''}
            onClick={() => setOrderFilter(f)}
          >
            {f === 'all' ? 'All' : formatOrderStatus(f)}
          </button>
        ))}
      </div>

      <div id="ordersList">
        {filtered.length === 0 ? (
          <div className="empty-state">No orders here yet.</div>
        ) : (
          filtered.map((o) => (
            <div className="order-card" data-order-id={o.id} key={o.id}>
              <div className="order-top">
                <div>
                  <h3>Order #{o.id}</h3>
                  <div className="meta">
                    {o.customer_name} · {o.customer_email}
                    {o.customer_phone ? ` · ${o.customer_phone}` : ''}
                  </div>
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

              <div
                className="meta"
                style={{ marginBottom: '.9em', lineHeight: 1.6 }}
              >
                <strong style={{ color: 'var(--charcoal)' }}>Deliver to:</strong>{' '}
                {o.ship_name || '—'}, {o.ship_phone || ''}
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

              {o.payment_method === 'upi' && o.upi_screenshot && (
                <div className="upi-admin-proof">
                  <img
                    src={o.upi_screenshot}
                    alt={`UPI screenshot order ${o.id}`}
                    onClick={() => setPreviewShot(o.upi_screenshot)}
                  />
                  <div>
                    <strong>UPI Screenshot</strong>
                    <span>Txn ID: {o.upi_txn_id || '—'}</span>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => setPreviewShot(o.upi_screenshot)}
                    >
                      View Full Screenshot
                    </button>
                  </div>
                </div>
              )}

              <div className="order-items">
                {o.items.map((it) => (
                  <div
                    className="order-item-row"
                    key={`${o.id}-${it.id || it.product_id}`}
                  >
                    <span className="name">
                      {it.name}{' '}
                      <span className="sub">
                        {[it.color, it.size].filter(Boolean).join(' · ')} · Qty{' '}
                        {it.qty}
                      </span>
                    </span>
                    <span>
                      ₹{(it.price * it.qty).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="order-top"
                style={{
                  marginTop: '.8em',
                  marginBottom: 0,
                  alignItems: 'center',
                }}
              >
                <div className="order-total">
                  Total: ₹{Number(o.subtotal).toLocaleString('en-IN')}
                </div>
                <div className="order-actions">
                  {o.status === 'in_process' && (
                    <button
                      type="button"
                      className="primary"
                      onClick={() =>
                        onUpdateOrderStatus(o.id, {
                          status: 'accepted',
                          verifyPayment: true,
                        })
                      }
                    >
                      Verify Payment &amp; Accept
                    </button>
                  )}
                  {o.status === 'pending' && (
                    <button
                      type="button"
                      className="primary"
                      onClick={() =>
                        onUpdateOrderStatus(o.id, { status: 'accepted' })
                      }
                    >
                      Accept Order
                    </button>
                  )}
                  {o.status === 'accepted' && (
                    <button
                      type="button"
                      className="primary"
                      onClick={() =>
                        onUpdateOrderStatus(o.id, {
                          status: 'out_for_delivery',
                        })
                      }
                    >
                      Out for Delivery
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={
                      o.status !== 'accepted' && o.status !== 'out_for_delivery'
                    }
                    onClick={() =>
                      onUpdateOrderStatus(o.id, { status: 'delivered' })
                    }
                  >
                    Mark Delivered
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {previewShot && (
        <div
          className="shot-lightbox"
          onClick={() => setPreviewShot('')}
        >
          <div className="shot-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="shot-close"
              onClick={() => setPreviewShot('')}
            >
              &times;
            </button>
            <img src={previewShot} alt="UPI payment proof" />
          </div>
        </div>
      )}
    </div>
  );
}
