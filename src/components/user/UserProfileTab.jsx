import { useEffect, useRef, useState } from 'react';
import { resizeAvatarImage } from '../../utils/imageResize';
import { validateName, validatePhone } from '../../utils/validation';

function getInitials(name) {
  return String(name || 'N')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export function UserProfileTab({
  active,
  user,
  onSaveProfile,
  onOpenPasswordModal,
}) {
  const fileRef = useRef(null);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [profileImage, setProfileImage] = useState(user?.profile_image || '');
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState({ show: false, text: '', error: false });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setName(user?.name || '');
    setPhone(user?.phone || '');
    setBio(user?.bio || '');
    setProfileImage(user?.profile_image || '');
  }, [user]);

  const handlePhotoPick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizeAvatarImage(file, 320);
      setProfileImage(dataUrl);
      setMsg({ show: false, text: '', error: false });
    } catch (err) {
      setMsg({
        show: true,
        text: err.message || 'Could not process image.',
        error: true,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const nameErr = validateName(name);
    if (nameErr) errs.name = nameErr;
    if (phone.trim()) {
      const phoneErr = validatePhone(phone);
      if (phoneErr) errs.phone = phoneErr;
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    const res = await onSaveProfile({
      name,
      phone,
      bio,
      profile_image: profileImage,
    });
    setBusy(false);

    if (res.ok) {
      setMsg({ show: true, text: 'Profile updated successfully.', error: false });
    } else {
      setMsg({
        show: true,
        text: res.error || 'Could not update profile.',
        error: true,
      });
    }
  };

  return (
    <div className={`panel${active ? ' active' : ''}`} id="panel-profile">
      <div className="profile-grid">
        {/* Profile Form Card */}
        <form noValidate className="dash-card" onSubmit={handleSubmit}>
          <div className="dash-card-head">
            <h3>Profile Information</h3>
          </div>

          <div className="profile-photo-editor">
            <div className="avatar-wrap avatar-wrap--lg">
              {profileImage ? (
                <img src={profileImage} alt={name} className="avatar-img" />
              ) : (
                <div className="avatar-fallback">{getInitials(name)}</div>
              )}
            </div>
            <div className="profile-photo-actions">
              <p className="photo-hint">
                Upload a square portrait (JPG, PNG, or WEBP).
              </p>
              <div className="photo-btn-row">
                <button
                  type="button"
                  className="dash-btn"
                  onClick={() => fileRef.current?.click()}
                >
                  Choose Photo
                </button>
                {profileImage && (
                  <button
                    type="button"
                    className="dash-btn"
                    onClick={() => setProfileImage('')}
                  >
                    Remove Photo
                  </button>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handlePhotoPick}
              />
            </div>
          </div>

          <div className="dash-form-grid" style={{ marginTop: '1.2em' }}>
            <div className={`dash-field${errors.name ? ' has-error' : ''}`}>
              <label htmlFor="profName">Full Name</label>
              <input
                id="profName"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((p) => ({ ...p, name: '' }));
                }}
              />
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>

            <div className={`dash-field${errors.phone ? ' has-error' : ''}`}>
              <label htmlFor="profPhone">Phone Number</label>
              <input
                id="profPhone"
                type="tel"
                placeholder="Enter your phone number"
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

            <div className="dash-field dash-field--full">
              <label htmlFor="profEmail">Email Address</label>
              <input
                id="profEmail"
                type="email"
                value={user?.email || ''}
                disabled
              />
            </div>

            <div className="dash-field dash-field--full">
              <label htmlFor="profBio">Style Note / Bio (optional)</label>
              <textarea
                id="profBio"
                rows={2}
                maxLength={200}
                placeholder="Preferred abaya length, hijab style, or delivery notes..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>
          </div>

          <div className="dash-form-actions">
            <button
              type="submit"
              className="dash-btn primary"
              disabled={busy}
            >
              {busy ? 'Saving…' : 'Save Changes'}
            </button>
          </div>

          {msg.show && (
            <p
              className="form-msg show"
              style={{
                color: msg.error ? '#B23A3A' : 'var(--olive-deep)',
                textAlign: 'left',
              }}
            >
              {msg.text}
            </p>
          )}
        </form>

        {/* Security Card */}
        <div className="dash-card security-card">
          <div className="dash-card-head">
            <h3>Security &amp; Account</h3>
          </div>
          <div className="details-list">
            <div>
              <span>Account Type</span>
              <strong>{user?.role === 'admin' ? 'Administrator' : 'Customer'}</strong>
            </div>
            <div>
              <span>Member Since</span>
              <strong>
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : '—'}
              </strong>
            </div>
          </div>
          <p className="security-desc">
            Keep your account secure by updating your password periodically.
          </p>
          <button
            type="button"
            className="dash-btn"
            style={{ width: '100%' }}
            onClick={onOpenPasswordModal}
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}
