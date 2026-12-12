import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { validateEmail, validatePassword } from '../../utils/validation';
import { PasswordInput } from '../common/PasswordInput';

export function UserLoginScreen({ onSuccess, onStartPreview }) {
  const { login } = useShop();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errs = {};
    const emailErr = validateEmail(email);
    const pwErr = validatePassword(password, { checkMin: false });
    if (emailErr) errs.email = emailErr;
    if (pwErr) errs.password = pwErr;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    const data = await login({ email, password });
    setBusy(false);

    if (!data.ok) {
      setServerError(data.error || 'Could not sign in.');
      return;
    }
    onSuccess(data.user);
  };

  return (
    <div id="loginScreen">
      <div className="auth-card">
        <p className="eyebrow">Your Account</p>
        <h1>Account Sign In</h1>
        <p className="sub">
          View your orders, wishlist, saved addresses, and profile on Nazaakat
          by Saniya.
        </p>
        <form noValidate id="userLoginForm" onSubmit={handleSubmit}>
          <div className={`field${errors.email ? ' field--error' : ''}`}>
            <label htmlFor="dashEmail">Email Address</label>
            <input
              type="email"
              id="dashEmail"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: '' }));
              }}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>

          <div className={`field${errors.password ? ' field--error' : ''}`}>
            <label htmlFor="dashPassword">Password</label>
            <PasswordInput
              id="dashPassword"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((p) => ({ ...p, password: '' }));
              }}
            />
            {errors.password && (
              <p className="field-error">{errors.password}</p>
            )}
          </div>

          <button type="submit" className="btn-submit" disabled={busy}>
            {busy ? 'Signing In…' : 'Sign In'}
          </button>

          <p
            className={`form-msg${serverError ? ' show' : ''}`}
            style={{ color: '#B23A3A' }}
          >
            {serverError}
          </p>
        </form>
        <p className="hint">
          New to Nazaakat?{' '}
          <Link to="/login" className="inline-link">
            Create an account or reset password →
          </Link>
        </p>
        <div className="preview-cta-wrap">
          <button
            type="button"
            className="dash-btn"
            style={{ width: '100%' }}
            onClick={onStartPreview}
          >
            Temp View: Preview User Dashboard (Frontend Only)
          </button>
        </div>
      </div>
    </div>
  );
}
