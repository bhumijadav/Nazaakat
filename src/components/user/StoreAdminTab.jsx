import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import { AdminCustomersTab } from '../admin/AdminCustomersTab';
import { AdminOrdersTab } from '../admin/AdminOrdersTab';
import { DeliveryMapTab } from '../admin/DeliveryMapTab';

export function StoreAdminTab({ active }) {
  const [subTab, setSubTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const loadStoreData = useCallback(async () => {
    const [ordersRes, customersRes] = await Promise.all([
      api.adminOrders(),
      api.adminCustomers(),
    ]);
    setOrders(ordersRes.orders || []);
    setCustomers(customersRes.customers || []);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (active && !loaded) {
      loadStoreData();
    }
  }, [active, loaded, loadStoreData]);

  const handleUpdateOrderStatus = async (id, payload) => {
    const nextStatus = typeof payload === 'string' ? payload : payload.status;
    const data = await api.adminUpdateOrderStatus(id, payload);
    if (data.ok) {
      setOrders((prev) =>
        prev.map((o) =>
          String(o.id) === String(id)
            ? {
                ...o,
                ...(data.order || {}),
                status: nextStatus,
              }
            : o
        )
      );
    } else {
      window.alert(data.error || 'Could not update order.');
    }
  };

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-store-admin">
      <div className="sub-tabs">
        <button
          type="button"
          className={subTab === 'orders' ? 'active' : ''}
          onClick={() => setSubTab('orders')}
        >
          Store Orders
        </button>
        <button
          type="button"
          className={subTab === 'customers' ? 'active' : ''}
          onClick={() => setSubTab('customers')}
        >
          Customers
        </button>
        <button
          type="button"
          className={subTab === 'map' ? 'active' : ''}
          onClick={() => setSubTab('map')}
        >
          Delivery Map
        </button>
      </div>

      <AdminOrdersTab
        active={subTab === 'orders'}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />
      <AdminCustomersTab
        active={subTab === 'customers'}
        customers={customers}
      />
      <DeliveryMapTab active={active && subTab === 'map'} />
    </div>
  );
}
