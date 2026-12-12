import { useState } from 'react';
import { api } from '../../services/api';
import {
  validateConfirmPassword,
  validatePassword,
} from '../../utils/validation';
import { PasswordInput } from '../common/PasswordInput';

export function ChangePasswordModal({ open, onClose, previewMode = false }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState({ show: false, text: '', error: false });
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const curErr = validatePassword(currentPassword, { checkMin: false });
    const newErr = validatePassword(newPassword, { minLength: 6 });
    const confErr = validateConfirmPassword(newPassword, confirmPassword);
    if (curErr) errs.currentPassword = curErr;
    if (newErr) errs.newPassword = newErr;
    if (confErr) errs.confirmPassword = confErr;

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    if (previewMode) {
      setBusy(false);
      setMsg({
        show: true,
        text: 'Password updated (frontend preview mode).',
        error: false,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setMsg({ show: false, text: '', error: false });
        onClose();
      }, 1000);
      return;
    }

    const data = await api.userChangePassword({
      currentPassword,
      newPassword,
    });
    setBusy(false);

    if (data.ok) {
      setMsg({ show: true, text: 'Password updated.', error: false });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setMsg({ show: false, text: '', error: false });
        onClose();
      }, 1000);
    } else {
      setMsg({ show: true, text: data.error, error: true });
    }
  };

  return (
    <div
      id="changePwModal"
      className={open ? 'open' : ''}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <h3>Change Password</h3>
        <form noValidate id="changePwForm" onSubmit={handleSubmit}>
          <div
            className={`field${errors.currentPassword ? ' field--error' : ''}`}
          >
            <label>Current Password</label>
            <PasswordInput
              id="curPw"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                setErrors((p) => ({ ...p, currentPassword: '' }));
              }}
            />
            {errors.currentPassword && (
              <div className="field-error">{errors.currentPassword}</div>
            )}
          </div>
          <div className={`field${errors.newPassword ? ' field--error' : ''}`}>
            <label>New Password</label>
            <PasswordInput
              id="newPw"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setErrors((p) => ({
                  ...p,
                  newPassword: '',
                  confirmPassword: '',
                }));
              }}
            />
            {errors.newPassword && (
              <div className="field-error">{errors.newPassword}</div>
            )}
          </div>
          <div
            className={`field${errors.confirmPassword ? ' field--error' : ''}`}
          >
            <label>Confirm New Password</label>
            <PasswordInput
              id="confirmNewPw"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setErrors((p) => ({ ...p, confirmPassword: '' }));
              }}
            />
            {errors.confirmPassword && (
              <div className="field-error">{errors.confirmPassword}</div>
            )}
          </div>
          <button type="submit" className="btn-submit" disabled={busy}>
            {busy ? 'Updating…' : 'Update Password'}
          </button>
          <p
            className={`form-msg${msg.show ? ' show' : ''}`}
            id="changePwMsg"
            style={{ color: msg.error ? '#B23A3A' : 'var(--olive-deep)' }}
          >
            {msg.text}
          </p>
        </form>
        <div className="modal-close-row">
          <a
            id="closePwModal"
            onClick={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            Close
          </a>
        </div>
      </div>
    </div>
  );
}
