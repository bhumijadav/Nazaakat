import { useState } from 'react';
import {
  validateName,
  validatePhone,
  validatePincode,
  validateRequired,
} from '../../utils/validation';

const EMPTY_FORM = {
  label: 'Home',
  full_name: '',
  phone: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  pincode: '',
  is_default: false,
};

export function UserAddressesTab({
  active,
  addresses,
  defaultName,
  defaultPhone,
  onAddAddress,
  onUpdateAddress,
  onDeleteAddress,
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      full_name: defaultName || '',
      phone: defaultPhone || '',
      is_default: addresses.length === 0,
    });
    setErrors({});
    setFormOpen(true);
  };

  const openEdit = (addr) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label || 'Home',
      full_name: addr.full_name || '',
      phone: addr.phone || '',
      address: addr.address || '',
      apartment: addr.apartment || '',
      city: addr.city || '',
      state: addr.state || '',
      pincode: addr.pincode || '',
      is_default: Boolean(addr.is_default),
    });
    setErrors({});
    setFormOpen(true);
  };

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const nameErr = validateName(form.full_name);
    const phoneErr = validatePhone(form.phone);
    const addrErr = validateRequired(form.address, 'Street address');
    const cityErr = validateRequired(form.city, 'City');
    const stateErr = validateRequired(form.state, 'State');
    const pinErr = validatePincode(form.pincode);

    if (nameErr) errs.full_name = nameErr;
    if (phoneErr) errs.phone = phoneErr;
    if (addrErr) errs.address = addrErr;
    if (cityErr) errs.city = cityErr;
    if (stateErr) errs.state = stateErr;
    if (pinErr) errs.pincode = pinErr;

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    const ok = editingId
      ? await onUpdateAddress(editingId, form)
      : await onAddAddress(form);
    setBusy(false);

    if (ok) {
      setFormOpen(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
  };

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-addresses">
      <div className="section-subhead">
        <h2>Saved Delivery Addresses ({addresses.length})</h2>
        {!formOpen && (
          <button type="button" className="dash-btn primary" onClick={openAdd}>
            + Add New Address
          </button>
        )}
      </div>

      {formOpen && (
        <form
          noValidate
          className="dash-card address-form-card"
          onSubmit={handleSubmit}
        >
          <div className="dash-card-head">
            <h3>{editingId ? 'Edit Address' : 'Add Delivery Address'}</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </button>
          </div>

          <div className="dash-form-grid">
            <div className="dash-field">
              <label>Address Label</label>
              <select
                value={form.label}
                onChange={(e) => handleField('label', e.target.value)}
              >
                <option value="Home">Home</option>
                <option value="Work">Work</option>
                <option value="Family">Family</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className={`dash-field${errors.full_name ? ' has-error' : ''}`}>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter recipient name"
                value={form.full_name}
                onChange={(e) => handleField('full_name', e.target.value)}
              />
              {errors.full_name && (
                <div className="field-error">{errors.full_name}</div>
              )}
            </div>

            <div className={`dash-field${errors.phone ? ' has-error' : ''}`}>
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={(e) => handleField('phone', e.target.value)}
              />
              {errors.phone && (
                <div className="field-error">{errors.phone}</div>
              )}
            </div>

            <div className={`dash-field${errors.pincode ? ' has-error' : ''}`}>
              <label>PIN Code</label>
              <input
                type="text"
                placeholder="Enter PIN code"
                value={form.pincode}
                onChange={(e) => handleField('pincode', e.target.value)}
              />
              {errors.pincode && (
                <div className="field-error">{errors.pincode}</div>
              )}
            </div>

            <div
              className={`dash-field dash-field--full${errors.address ? ' has-error' : ''}`}
            >
              <label>Street Address</label>
              <input
                type="text"
                placeholder="House no., street, area"
                value={form.address}
                onChange={(e) => handleField('address', e.target.value)}
              />
              {errors.address && (
                <div className="field-error">{errors.address}</div>
              )}
            </div>

            <div className="dash-field dash-field--full">
              <label>Apartment, suite, etc. (optional)</label>
              <input
                type="text"
                placeholder="Enter apartment or landmark"
                value={form.apartment}
                onChange={(e) => handleField('apartment', e.target.value)}
              />
            </div>

            <div className={`dash-field${errors.city ? ' has-error' : ''}`}>
              <label>City</label>
              <input
                type="text"
                placeholder="Enter city"
                value={form.city}
                onChange={(e) => handleField('city', e.target.value)}
              />
              {errors.city && <div className="field-error">{errors.city}</div>}
            </div>

            <div className={`dash-field${errors.state ? ' has-error' : ''}`}>
              <label>State</label>
              <input
                type="text"
                placeholder="Enter state"
                value={form.state}
                onChange={(e) => handleField('state', e.target.value)}
              />
              {errors.state && (
                <div className="field-error">{errors.state}</div>
              )}
            </div>
          </div>

          <label className="dash-check">
            <input
              type="checkbox"
              checked={form.is_default}
              onChange={(e) => handleField('is_default', e.target.checked)}
            />{' '}
            Set as default delivery address
          </label>

          <div className="dash-form-actions">
            <button
              type="submit"
              className="dash-btn primary"
              disabled={busy}
            >
              {busy ? 'Saving…' : editingId ? 'Update Address' : 'Save Address'}
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 && !formOpen ? (
        <div className="empty-state">
          No delivery addresses saved yet. Add one for faster checkout.
        </div>
      ) : (
        <div className="address-grid">
          {addresses.map((addr) => (
            <div
              className={`dash-card address-card${addr.is_default ? ' is-default' : ''}`}
              key={addr.id}
            >
              <div className="address-label-row">
                <span className="addr-tag">{addr.label}</span>
                {Boolean(addr.is_default) && (
                  <span className="default-pill">Default</span>
                )}
              </div>
              <div className="addr-name">{addr.full_name}</div>
              <div className="addr-phone">{addr.phone}</div>
              <p className="addr-lines">
                {addr.address}
                {addr.apartment ? `, ${addr.apartment}` : ''}
                <br />
                {addr.city}, {addr.state} — {addr.pincode}
              </p>
              <div className="address-actions">
                {!addr.is_default && (
                  <button
                    type="button"
                    className="dash-btn"
                    onClick={() =>
                      onUpdateAddress(addr.id, { is_default: true })
                    }
                  >
                    Set Default
                  </button>
                )}
                <button
                  type="button"
                  className="dash-btn"
                  onClick={() => openEdit(addr)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="dash-btn"
                  onClick={() => onDeleteAddress(addr.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
