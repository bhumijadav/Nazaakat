import QRCode from 'qrcode';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/common/Logo';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { assetUrl, formatINR } from '../utils/format';
import { resizePaymentScreenshot } from '../utils/imageResize';
import {
  validateName,
  validatePhone,
  validatePincode,
  validateRequired,
} from '../utils/validation';
import './CheckoutPage.css';

const MERCHANT_UPI_ID = 'nazaakatbysaniya@okaxis';
const MERCHANT_NAME = 'Nazaakat by Saniya';

export function CheckoutPage() {
  const { user, ready, cart, requireLogin, refreshCart, checkout } = useShop();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [initialized, setInitialized] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [pincode, setPincode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [upiTxnId, setUpiTxnId] = useState('');
  const [upiScreenshot, setUpiScreenshot] = useState('');
  const [upiScreenshotName, setUpiScreenshotName] = useState('');

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [msg, setMsg] = useState({ show: false, text: '', error: false });

  useEffect(() => {
    document.title = 'Checkout — Nazaakat by Saniya';
  }, []);

  const applyAddress = (addr) => {
    if (!addr) return;
    setName(addr.full_name || '');
    setPhone(addr.phone || '');
    setAddress(addr.address || '');
    setApartment(addr.apartment || '');
    setCity(addr.city || '');
    setStateVal(addr.state || '');
    setPincode(addr.pincode || '');
    setErrors({});
  };

  useEffect(() => {
    if (!ready) return;
    let active = true;
    (async () => {
      if (!(await requireLogin('Please sign in to check out.'))) return;
      const [, addrRes] = await Promise.all([
        refreshCart(),
        api.getUserAddresses(),
      ]);
      if (!active) return;
      const list = addrRes?.addresses || [];
      setSavedAddresses(list);
      const def = list.find((a) => a.is_default) || list[0];
      if (def) applyAddress(def);
      setInitialized(true);
    })();
    return () => {
      active = false;
    };
  }, [ready]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    if (paymentMethod !== 'upi' || subtotal <= 0) return;
    const upiUri = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${subtotal}&cu=INR&tn=${encodeURIComponent('Nazaakat Order')}`;
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 1,
      color: { dark: '#2A241D', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [paymentMethod, subtotal]);

  const handleScreenshotChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizePaymentScreenshot(file);
      setUpiScreenshot(dataUrl);
      setUpiScreenshotName(file.name);
      setErrors((prev) => ({ ...prev, upiScreenshot: '' }));
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        upiScreenshot: err.message || 'Could not process screenshot image.',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};

    const nameErr = validateName(name);
    const phoneErr = validatePhone(phone);
    const addrErr = validateRequired(address, 'Address');
    const cityErr = validateRequired(city, 'City');
    const stateErr = validateRequired(stateVal, 'State');
    const pinErr = validatePincode(pincode);

    if (nameErr) errs.name = nameErr;
    if (phoneErr) errs.phone = phoneErr;
    if (addrErr) errs.address = addrErr;
    if (cityErr) errs.city = cityErr;
    if (stateErr) errs.state = stateErr;
    if (pinErr) errs.pincode = pinErr;

    if (paymentMethod === 'upi') {
      const cleanTxn = upiTxnId.trim();
      if (!cleanTxn || cleanTxn.length < 6) {
        errs.upiTxnId =
          'Please enter a valid UPI Transaction ID / UTR number (min 6 characters).';
      }
      if (!upiScreenshot) {
        errs.upiScreenshot =
          'Please upload your UPI / GPay payment screenshot or image.';
      }
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    const data = await checkout({
      paymentMethod,
      address: {
        name,
        phone,
        address,
        apartment,
        city,
        state: stateVal,
        pincode,
      },
      ...(paymentMethod === 'upi'
        ? { upiTxnId: upiTxnId.trim(), upiScreenshot }
        : {}),
    });

    if (data.ok) {
      setOrderPlaced(true);
      setMsg({
        show: true,
        text:
          paymentMethod === 'upi'
            ? `Order #${data.order.id} placed & In Process! Your UPI payment (Txn: ${upiTxnId.trim()}) is pending verification. Once verified, delivery updates will begin.`
            : `Order #${data.order.id} placed! It's now Pending — Nazaakat will confirm it shortly.`,
        error: false,
      });
      setTimeout(() => {
        navigate('/user/orders');
      }, paymentMethod === 'upi' ? 2800 : 1800);
    } else {
      setMsg({
        show: true,
        text: data.error || 'Something went wrong placing your order.',
        error: true,
      });
      setSubmitting(false);
    }
  };

  return (
    <div className="checkout-page">
      <header>
        <Logo to="/" />
      </header>

      <main id="checkoutMain">
        {!user || !initialized ? null : cart.length === 0 && !orderPlaced ? (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            Your bag is empty. <Link to="/">Continue shopping</Link>
          </div>
        ) : (
          <>
            <section>
              <h2>Delivery Address</h2>
              {savedAddresses.length > 0 && (
                <div className="field">
                  <label htmlFor="savedAddrSelect">Use Saved Address</label>
                  <select
                    id="savedAddrSelect"
                    defaultValue={savedAddresses[0]?.id || ''}
                    onChange={(e) => {
                      const chosen = savedAddresses.find(
                        (a) => String(a.id) === e.target.value
                      );
                      if (chosen) applyAddress(chosen);
                    }}
                  >
                    {savedAddresses.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.label} — {a.full_name}, {a.city} ({a.pincode})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <form noValidate id="checkoutForm" onSubmit={handleSubmit}>
                <div className="row-2">
                  <div className={`field${errors.name ? ' has-error' : ''}`}>
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter full name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((p) => ({ ...p, name: '' }));
                      }}
                    />
                    {errors.name && (
                      <div className="field-error">{errors.name}</div>
                    )}
                  </div>
                  <div className={`field${errors.phone ? ' has-error' : ''}`}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="Enter phone number"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((p) => ({ ...p, phone: '' }));
                      }}
                    />
                    {errors.phone && (
                      <div className="field-error">{errors.phone}</div>
                    )}
                  </div>
                </div>

                <div className={`field${errors.address ? ' has-error' : ''}`}>
                  <label htmlFor="address">Address</label>
                  <input
                    type="text"
                    id="address"
                    placeholder="House no., street, area"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setErrors((p) => ({ ...p, address: '' }));
                    }}
                  />
                  {errors.address && (
                    <div className="field-error">{errors.address}</div>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="apartment">
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    type="text"
                    id="apartment"
                    placeholder="Apartment, floor, or landmark"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                  />
                </div>

                <div className="row-3">
                  <div className={`field${errors.city ? ' has-error' : ''}`}>
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      placeholder="City"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        setErrors((p) => ({ ...p, city: '' }));
                      }}
                    />
                    {errors.city && (
                      <div className="field-error">{errors.city}</div>
                    )}
                  </div>
                  <div className={`field${errors.state ? ' has-error' : ''}`}>
                    <label htmlFor="state">State</label>
                    <input
                      type="text"
                      id="state"
                      placeholder="State"
                      value={stateVal}
                      onChange={(e) => {
                        setStateVal(e.target.value);
                        setErrors((p) => ({ ...p, state: '' }));
                      }}
                    />
                    {errors.state && (
                      <div className="field-error">{errors.state}</div>
                    )}
                  </div>
                  <div className={`field${errors.pincode ? ' has-error' : ''}`}>
                    <label htmlFor="pincode">PIN Code</label>
                    <input
                      type="text"
                      id="pincode"
                      placeholder="PIN Code"
                      value={pincode}
                      onChange={(e) => {
                        setPincode(e.target.value);
                        setErrors((p) => ({ ...p, pincode: '' }));
                      }}
                    />
                    {errors.pincode && (
                      <div className="field-error">{errors.pincode}</div>
                    )}
                  </div>
                </div>

                <h2 style={{ marginTop: '1.6em' }}>Payment Method</h2>
                <div className="pay-options">
                  <label
                    className={`pay-option${paymentMethod === 'cod' ? ' selected' : ''}`}
                    id="codOption"
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => {
                        setPaymentMethod('cod');
                        setErrors((p) => ({
                          ...p,
                          upiTxnId: '',
                          upiScreenshot: '',
                        }));
                      }}
                    />
                    <span className="pay-label">Cash on Delivery</span>
                    <span className="pay-tag">Available</span>
                  </label>

                  <label
                    className={`pay-option${paymentMethod === 'upi' ? ' selected' : ''}`}
                    id="upiOption"
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                    />
                    <span className="pay-label">UPI / GPay (QR &amp; Screenshot)</span>
                    <span className="pay-tag">Available</span>
                  </label>

                  <label className="pay-option disabled">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      disabled
                    />
                    <span className="pay-label">Credit / Debit Card</span>
                    <span
                      className="pay-tag"
                      style={{ background: 'var(--taupe)' }}
                    >
                      Coming Soon
                    </span>
                  </label>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="upi-box">
                    <div className="upi-qr-row">
                      <div className="upi-qr-card">
                        {qrDataUrl && (
                          <img src={qrDataUrl} alt="Nazaakat UPI QR Code" />
                        )}
                        <small>Scan via GPay / UPI</small>
                      </div>
                      <div className="upi-qr-info">
                        <h3>Pay via UPI / Google Pay</h3>
                        <div className="upi-id-pill">
                          UPI ID: <strong>{MERCHANT_UPI_ID}</strong>
                        </div>
                        <p>
                          Scan this QR code with GPay, PhonePe, Paytm, or any
                          UPI app, complete your payment, then enter your
                          Transaction ID (UTR) and upload your payment
                          screenshot below.
                        </p>
                        <div className="upi-amount-line">
                          Payable Amount: <strong>{formatINR(subtotal)}</strong>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`field${errors.upiTxnId ? ' has-error' : ''}`}
                    >
                      <label htmlFor="upiTxnId">
                        Transaction ID / UTR No.
                      </label>
                      <input
                        type="text"
                        id="upiTxnId"
                        placeholder="Enter UPI Transaction ID / UTR No. (e.g. 412398765432)"
                        value={upiTxnId}
                        onChange={(e) => {
                          setUpiTxnId(e.target.value);
                          setErrors((p) => ({ ...p, upiTxnId: '' }));
                        }}
                      />
                      {errors.upiTxnId && (
                        <div className="field-error">{errors.upiTxnId}</div>
                      )}
                    </div>

                    <div
                      className={`field${errors.upiScreenshot ? ' has-error' : ''}`}
                      style={{ marginBottom: 0 }}
                    >
                      <label>Upload Payment Screenshot / Image</label>
                      <div className="upi-upload-row">
                        <button
                          type="button"
                          className="upi-upload-btn"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          {upiScreenshot
                            ? 'Change Screenshot'
                            : 'Upload Screenshot'}
                        </button>
                        <span
                          style={{ fontSize: '.8rem', color: 'var(--taupe)' }}
                        >
                          {upiScreenshotName || 'JPG, PNG, or WEBP accepted'}
                        </span>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        hidden
                        onChange={handleScreenshotChange}
                      />

                      {upiScreenshot && (
                        <div className="upi-shot-preview">
                          <img
                            src={upiScreenshot}
                            alt="Uploaded UPI screenshot"
                          />
                          <span style={{ fontSize: '.82rem' }}>
                            Screenshot attached ✓
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setUpiScreenshot('');
                              setUpiScreenshotName('');
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      )}

                      {errors.upiScreenshot && (
                        <div className="field-error">
                          {errors.upiScreenshot}
                        </div>
                      )}
                    </div>

                    <div className="upi-note">
                      <strong>Note:</strong> Orders paid via UPI / GPay start in{' '}
                      <strong>In Process</strong> status until our team verifies
                      your transaction. Once verified, you will start receiving
                      order &amp; delivery status messages in your dashboard.
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="place-order-btn"
                  id="placeOrderBtn"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Placing order…'
                    : paymentMethod === 'upi'
                      ? `Submit UPI Order (${formatINR(subtotal)})`
                      : 'Place Order'}
                </button>
                <p
                  className={`form-msg${msg.show ? ' show' : ''}`}
                  id="checkoutMsg"
                  style={{
                    color: msg.error ? '#B23A3A' : 'var(--olive-deep)',
                  }}
                >
                  {msg.text}
                </p>
              </form>
            </section>

            <aside>
              <div className="summary-card">
                <h2>Order Summary</h2>
                <div id="summaryItems">
                  {cart.map((it) => (
                    <div className="summary-item" key={it.product_id}>
                      <img src={assetUrl(it.image)} alt={it.name} />
                      <div className="summary-item-info">
                        <h4>{it.name}</h4>
                        <div className="meta">
                          {[it.color, it.size].filter(Boolean).join(' · ')} ·
                          Qty {it.qty}
                        </div>
                        <div className="price">
                          {formatINR(it.price * it.qty)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="totals" id="summaryTotals">
                  <div>
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div>
                    <span>Shipping</span>
                    <span>Calculated on delivery</span>
                  </div>
                  <div className="grand">
                    <span>Total</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </>
        )}
      </main>
    </div>
  );
}
