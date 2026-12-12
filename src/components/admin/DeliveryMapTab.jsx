import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { api } from '../../services/api';

const STATUS_COLORS = {
  in_process: '#B08D4F',
  pending: '#8B7059',
  accepted: '#535731',
  out_for_delivery: '#6E7350',
  delivered: '#2A241D',
};

export function DeliveryMapTab({ active }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const hasLoadedRef = useRef(false);
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    if (!active) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.invalidateSize();
    }

    if (hasLoadedRef.current) return;
    hasLoadedRef.current = true;

    let cancelled = false;
    setLoading(true);

    (async () => {
      const data = await api.adminDeliveryLocations();
      if (cancelled) return;
      const pins = data.pins || [];
      setLoading(false);

      if (pins.length === 0) {
        setEmpty(true);
        return;
      }

      if (!mapContainerRef.current) return;
      const map = L.map(mapContainerRef.current).setView(
        [pins[0].lat, pins[0].lng],
        6
      );
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      const bounds = [];
      pins.forEach((p) => {
        const color = STATUS_COLORS[p.status] || '#8B7059';
        const marker = L.circleMarker([p.lat, p.lng], {
          radius: 9,
          color: '#FBF8F2',
          weight: 2,
          fillColor: color,
          fillOpacity: 0.9,
        }).addTo(map);
        marker.bindPopup(`
          <strong>Order #${p.orderId}</strong><br>
          ${p.name}<br>
          ${p.city}, ${p.state}<br>
          <span style="text-transform:uppercase;font-size:.75em;">${p.status}</span> · ₹${Number(
            p.subtotal
          ).toLocaleString('en-IN')}
        `);
        bounds.push([p.lat, p.lng]);
      });

      if (bounds.length > 1) {
        map.fitBounds(bounds, { padding: [30, 30] });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [active]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-map">
      <p
        style={{
          fontSize: '.82rem',
          color: 'var(--taupe)',
          marginBottom: '1.2em',
          lineHeight: 1.6,
        }}
      >
        Pins are placed using the <strong>delivery address</strong> each
        customer entered at checkout (city, state, PIN code) — not their
        device&apos;s live location. Pin position is approximate, based on that
        address text.
      </p>

      {!empty && (
        <div
          id="deliveryMap"
          ref={mapContainerRef}
          style={{
            height: '520px',
            border: '1px solid var(--line)',
            borderRadius: '12px',
          }}
        >
          {loading && <div className="empty-state">Locating deliveries…</div>}
        </div>
      )}

      {empty && (
        <div className="empty-state" id="mapEmpty">
          No orders with a delivery address yet.
        </div>
      )}
    </div>
  );
}
