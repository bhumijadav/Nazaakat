import { useRef, useState } from 'react';
import { resizeAvatarImage } from '../../utils/imageResize';

function getInitials(name) {
  const parts = String(name || 'N')
    .trim()
    .split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export function UserProfileBanner({
  user,
  onUpdateAvatar,
  onOpenPasswordModal,
  onNavigateTab,
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setUploading(true);
      const dataUrl = await resizeAvatarImage(file, 320);
      await onUpdateAvatar(dataUrl);
    } catch (err) {
      window.alert(err.message || 'Could not update profile photo.');
    } finally {
      setUploading(false);
    }
  };

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      })
    : 'Recently';

  return (
    <div className="profile-banner">
      <div className="profile-banner-left">
        <div className="avatar-wrap">
          {user?.profile_image ? (
            <img
              src={user.profile_image}
              alt={user.name}
              className="avatar-img"
            />
          ) : (
            <div className="avatar-fallback">{getInitials(user?.name)}</div>
          )}
          <button
            type="button"
            className="avatar-upload-btn"
            aria-label="Upload profile photo"
            title="Update photo"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            hidden
            onChange={handleFileChange}
          />
        </div>

        <div className="profile-banner-info">
          <div className="profile-name-row">
            <h1>{user?.name}</h1>
            <span className="role-pill">
              {user?.role === 'admin' ? 'Admin' : 'Member'}
            </span>
          </div>
          <p className="profile-meta">
            {user?.email}
            {user?.phone ? ` · ${user.phone}` : ''}
          </p>
          <p className="profile-since">Member since {memberSince}</p>
          {user?.bio && <p className="profile-bio">&ldquo;{user.bio}&rdquo;</p>}
        </div>
      </div>

      <div className="profile-banner-actions">
        <button
          type="button"
          className="dash-btn"
          onClick={() => onNavigateTab('profile')}
        >
          Edit Profile
        </button>
        <button
          type="button"
          className="dash-btn"
          onClick={onOpenPasswordModal}
        >
          Change Password
        </button>
      </div>
    </div>
  );
}
