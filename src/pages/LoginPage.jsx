import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/common/Logo';
import { PasswordInput } from '../components/common/PasswordInput';
import { useShop } from '../context/ShopContext';
import { SAMPLE_OTP_CODE } from '../data/sampleDashboard';
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validateOtp,
  validatePassword,
  validatePhone,
} from '../utils/validation';
import './LoginPage.css';

export function LoginPage() {
  const {
    user,
    ready,
    setUser,
    login,
    register,
    logout,
    resetPassword,
    sendEmailOtp,
    verifyEmailOtp,
    consumeRedirect,
  } = useShop();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [alreadySignedIn, setAlreadySignedIn] = useState(false);
  const initialCheckedRef = useRef(false);
  const [redirectUrl, setRedirectUrl] = useState('/');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loginErrors, setLoginErrors] = useState({});
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginMsg, setLoginMsg] = useState({ show: false, text: '', error: false });

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regAgree, setRegAgree] = useState(false);
  const [regErrors, setRegErrors] = useState({});
  const [regBusy, setRegBusy] = useState(false);
  const [regMsg, setRegMsg] = useState({ show: false, text: '', error: false });

  // 4-digit Email OTP state for Sign Up
  const [otpInput, setOtpInput] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState('');
  const [otpCooldown, setOtpCooldown] = useState(0);

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotPhone, setForgotPhone] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotErrors, setForgotErrors] = useState({});
  const [forgotBusy, setForgotBusy] = useState(false);
  const [forgotMsg, setForgotMsg] = useState({ show: false, text: '', error: false });

  useEffect(() => {
    document.title = 'Login / Register — Nazaakat by Saniya';
  }, []);

  useEffect(() => {
    if (!ready || initialCheckedRef.current) return;
    initialCheckedRef.current = true;
    if (user) {
      setAlreadySignedIn(true);
      setRedirectUrl(consumeRedirect() || '/');
    }
  }, [ready, user, consumeRedirect]);

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const t = setTimeout(() => setOtpCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [otpCooldown]);

  const goAfterAuth = () => {
    const redirect = consumeRedirect();
    setTimeout(() => {
      navigate(redirect || '/');
    }, 900);
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setLoginErrors({});
    setRegErrors({});
    setForgotErrors({});
    setLoginMsg({ show: false, text: '', error: false });
    setRegMsg({ show: false, text: '', error: false });
    setForgotMsg({ show: false, text: '', error: false });
  };

  /* ---------------- Login submit ---------------- */
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const emailErr = validateEmail(loginEmail);
    const pwErr = validatePassword(loginPassword, { checkMin: false });
    if (emailErr) errs.email = emailErr;
    if (pwErr) errs.password = pwErr;

    setLoginErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoginBusy(true);
    const result = await login({ email: loginEmail, password: loginPassword });
    setLoginBusy(false);

    if (result.ok) {
      setLoginMsg({
        show: true,
        text: "Welcome back — you're signed in.",
        error: false,
      });
      setLoginEmail('');
      setLoginPassword('');
      goAfterAuth();
    } else {
      setLoginMsg({
        show: true,
        text: result.error,
        error: true,
      });
    }
  };

  /* ---------------- Email OTP handlers ---------------- */
  const handleRegEmailChange = (val) => {
    setRegEmail(val);
    setRegErrors((prev) => ({ ...prev, email: '', otp: '' }));
    if (otpSent || emailVerified) {
      setOtpSent(false);
      setEmailVerified(false);
      setOtpInput('');
      setDevOtpHint('');
      setOtpCooldown(0);
    }
  };

  const handleSendOtp = async () => {
    const emailErr = validateEmail(regEmail);
    if (emailErr) {
      setRegErrors((prev) => ({ ...prev, email: emailErr }));
      return;
    }

    setOtpSending(true);
    setRegErrors((prev) => ({ ...prev, email: '', otp: '' }));
    const res = await sendEmailOtp(regEmail);
    setOtpSending(false);

    if (res.ok) {
      setOtpSent(true);
      setEmailVerified(false);
      setOtpInput('');
      setDevOtpHint(
        res.devOtp
          ? `Sample test OTP: ${SAMPLE_OTP_CODE} (or ${res.devOtp})`
          : `Sample test OTP: ${SAMPLE_OTP_CODE}`
      );
      setOtpCooldown(30);
    } else if (res.offline) {
      setOtpSent(true);
      setEmailVerified(false);
      setOtpInput('');
      setDevOtpHint(`Frontend test mode — use sample OTP: ${SAMPLE_OTP_CODE}`);
      setOtpCooldown(30);
    } else {
      setRegErrors((prev) => ({ ...prev, email: res.error || 'Could not send OTP.' }));
    }
  };

  const handleVerifyOtp = async () => {
    const emailErr = validateEmail(regEmail);
    const otpErr = validateOtp(otpInput);
    if (emailErr || otpErr) {
      setRegErrors((prev) => ({
        ...prev,
        ...(emailErr ? { email: emailErr } : {}),
        ...(otpErr ? { otp: otpErr } : {}),
      }));
      return;
    }

    setOtpVerifying(true);
    const res = await verifyEmailOtp({ email: regEmail, otp: otpInput });
    setOtpVerifying(false);

    if (res.ok || (res.offline && otpInput.trim() === SAMPLE_OTP_CODE)) {
      setEmailVerified(true);
      setDevOtpHint('Email verified successfully.');
      setRegErrors((prev) => ({ ...prev, otp: '', email: '' }));
    } else {
      setRegErrors((prev) => ({
        ...prev,
        otp: res.offline
          ? `Invalid OTP. Use sample OTP ${SAMPLE_OTP_CODE} for frontend test.`
          : res.error || 'Invalid 4-digit OTP.',
      }));
    }
  };

  /* ---------------- Register submit ---------------- */
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const errs = {};

    const nameErr = validateName(regName);
    const emailErr = validateEmail(regEmail);
    const phoneErr = validatePhone(regPhone);
    const pwErr = validatePassword(regPassword, { minLength: 6 });
    const confirmErr = validateConfirmPassword(regPassword, regConfirmPassword);

    if (nameErr) errs.name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (!emailErr && !emailVerified) {
      errs.otp = otpSent
        ? 'Please enter and verify the 4-digit OTP first.'
        : 'Please click Send OTP and verify your email first.';
    }
    if (phoneErr) errs.phone = phoneErr;
    if (pwErr) errs.password = pwErr;
    if (confirmErr) errs.confirmPassword = confirmErr;
    if (!regAgree) errs.agree = 'Please agree to the Terms & Privacy Policy.';

    setRegErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setRegBusy(true);
    const result = await register({
      name: regName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
    });
    setRegBusy(false);

    if (result.ok || result.offline) {
      if (result.offline) {
        setUser({
          id: Date.now(),
          name: regName.trim(),
          email: regEmail.trim().toLowerCase(),
          phone: regPhone.trim(),
          role: 'customer',
          profile_image: '',
          bio: '',
          created_at: new Date().toISOString(),
        });
      }
      setRegMsg({
        show: true,
        text: result.offline
          ? 'Frontend test account created — welcome to Nazaakat.'
          : 'Account created — welcome to Nazaakat.',
        error: false,
      });
      setRegName('');
      setRegEmail('');
      setRegPhone('');
      setRegPassword('');
      setRegConfirmPassword('');
      setOtpInput('');
      setOtpSent(false);
      setEmailVerified(false);
      setDevOtpHint('');
      goAfterAuth();
    } else {
      setRegMsg({
        show: true,
        text: result.error,
        error: true,
      });
    }
  };

  /* ---------------- Forgot Password submit ---------------- */
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const emailErr = validateEmail(forgotEmail);
    const phoneErr = validatePhone(forgotPhone);
    const pwErr = validatePassword(forgotNewPassword, { minLength: 6 });

    if (emailErr) errs.email = emailErr;
    if (phoneErr) errs.phone = phoneErr;
    if (pwErr) errs.newPassword = pwErr;

    setForgotErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setForgotBusy(true);
    const result = await resetPassword({
      email: forgotEmail,
      phone: forgotPhone,
      newPassword: forgotNewPassword,
    });
    setForgotBusy(false);

    if (result.ok) {
      setForgotMsg({
        show: true,
        text: 'Password updated! You can sign in now.',
        error: false,
      });
      setForgotEmail('');
      setForgotPhone('');
      setForgotNewPassword('');
      setTimeout(() => {
        setForgotMsg({ show: false, text: '', error: false });
        switchMode('login');
      }, 1200);
    } else {
      setForgotMsg({
        show: true,
        text: result.error,
        error: true,
      });
    }
  };

  let cardTitle = 'Welcome Back';
  let cardSub = 'Sign in to track orders and save your favourites.';

  if (alreadySignedIn && user) {
    cardTitle = `Welcome, ${user.name.split(' ')[0]}`;
    cardSub = `You're signed in as ${user.email}.`;
  } else if (mode === 'register') {
    cardTitle = 'Join Nazaakat';
    cardSub = 'Create an account for a faster checkout and order history.';
  } else if (mode === 'forgot') {
    cardTitle = 'Reset Password';
    cardSub = "We'll verify your account, then let you set a new password.";
  }

  return (
    <div className="login-page">
      <header>
        <Logo to="/" />
      </header>

      <main>
        <div
          className={`auth-card${!alreadySignedIn && mode === 'register' ? ' auth-card--wide' : ''}`}
        >
          <p className="eyebrow">Your Account</p>
          <h1 id="cardTitle">{cardTitle}</h1>
          <p className="sub" id="cardSub">
            {cardSub}
          </p>

          {!alreadySignedIn && mode !== 'forgot' && (
            <div className="tabs">
              <button
                type="button"
                className={`tab${mode === 'login' ? ' active' : ''}`}
                id="tabLogin"
                onClick={() => switchMode('login')}
              >
                Login
              </button>
              <button
                type="button"
                className={`tab${mode === 'register' ? ' active' : ''}`}
                id="tabRegister"
                onClick={() => switchMode('register')}
              >
                Register
              </button>
            </div>
          )}

          {!alreadySignedIn && (
            <>
              {/* LOGIN */}
              <form
                noValidate
                className={`form-panel${mode === 'login' ? ' active' : ''}`}
                id="loginForm"
                onSubmit={handleLoginSubmit}
              >
                <div
                  className={`field${loginErrors.email ? ' field--error' : ''}`}
                >
                  <label htmlFor="loginEmail">Email Address</label>
                  <input
                    type="email"
                    id="loginEmail"
                    placeholder="Enter your email"
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      setLoginErrors((p) => ({ ...p, email: '' }));
                    }}
                  />
                  {loginErrors.email && (
                    <p className="field-error">{loginErrors.email}</p>
                  )}
                </div>

                <div
                  className={`field${loginErrors.password ? ' field--error' : ''}`}
                >
                  <label htmlFor="loginPassword">Password</label>
                  <PasswordInput
                    id="loginPassword"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      setLoginErrors((p) => ({ ...p, password: '' }));
                    }}
                  />
                  {loginErrors.password && (
                    <p className="field-error">{loginErrors.password}</p>
                  )}
                </div>

                <div className="row-between">
                  <label className="checkbox-row" style={{ margin: 0 }}>
                    <input
                      type="checkbox"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />{' '}
                    Remember me
                  </label>
                  <a
                    href="#"
                    id="forgotPasswordLink"
                    onClick={(e) => {
                      e.preventDefault();
                      switchMode('forgot');
                    }}
                  >
                    Forgot password?
                  </a>
                </div>
                <button type="submit" className="btn-submit" disabled={loginBusy}>
                  Sign In
                </button>
                <p
                  className={`form-msg${loginMsg.show ? ' show' : ''}`}
                  id="loginMsg"
                  style={{
                    color: loginMsg.error ? '#B23A3A' : 'var(--olive-deep)',
                  }}
                >
                  {loginMsg.text || "Welcome back — you're signed in."}
                </p>
              </form>

              {/* FORGOT PASSWORD */}
              <form
                noValidate
                className={`form-panel${mode === 'forgot' ? ' active' : ''}`}
                id="forgotForm"
                onSubmit={handleForgotSubmit}
              >
                <p
                  className="sub"
                  style={{ marginTop: '-.3em', textAlign: 'left' }}
                >
                  Enter your email and the phone number on your account, then
                  choose a new password.
                </p>
                <div
                  className={`field${forgotErrors.email ? ' field--error' : ''}`}
                >
                  <label htmlFor="forgotEmail">Email Address</label>
                  <input
                    type="email"
                    id="forgotEmail"
                    placeholder="Enter your email"
                    value={forgotEmail}
                    onChange={(e) => {
                      setForgotEmail(e.target.value);
                      setForgotErrors((p) => ({ ...p, email: '' }));
                    }}
                  />
                  {forgotErrors.email && (
                    <p className="field-error">{forgotErrors.email}</p>
                  )}
                </div>

                <div
                  className={`field${forgotErrors.phone ? ' field--error' : ''}`}
                >
                  <label htmlFor="forgotPhone">Phone Number on File</label>
                  <input
                    type="tel"
                    id="forgotPhone"
                    placeholder="Enter your phone number"
                    value={forgotPhone}
                    onChange={(e) => {
                      setForgotPhone(e.target.value);
                      setForgotErrors((p) => ({ ...p, phone: '' }));
                    }}
                  />
                  {forgotErrors.phone && (
                    <p className="field-error">{forgotErrors.phone}</p>
                  )}
                </div>

                <div
                  className={`field${forgotErrors.newPassword ? ' field--error' : ''}`}
                >
                  <label htmlFor="forgotNewPassword">New Password</label>
                  <PasswordInput
                    id="forgotNewPassword"
                    placeholder="Enter new password"
                    value={forgotNewPassword}
                    onChange={(e) => {
                      setForgotNewPassword(e.target.value);
                      setForgotErrors((p) => ({ ...p, newPassword: '' }));
                    }}
                  />
                  {forgotErrors.newPassword && (
                    <p className="field-error">{forgotErrors.newPassword}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={forgotBusy}
                >
                  Reset Password
                </button>
                <p
                  className={`form-msg${forgotMsg.show ? ' show' : ''}`}
                  id="forgotMsg"
                  style={{
                    color: forgotMsg.error ? '#B23A3A' : 'var(--olive-deep)',
                  }}
                >
                  {forgotMsg.text}
                </p>
                <p className="switch-line" style={{ marginTop: '.9em' }}>
                  <button
                    type="button"
                    id="backToLoginFromForgot"
                    onClick={() => switchMode('login')}
                  >
                    ← Back to Sign In
                  </button>
                </p>
              </form>

              {/* REGISTER (Two-column single-view layout) */}
              <form
                noValidate
                className={`form-panel${mode === 'register' ? ' active' : ''}`}
                id="registerForm"
                onSubmit={handleRegisterSubmit}
              >
                <div className="reg-grid">
                  {/* Column 1, Row 1: Full Name */}
                  <div
                    className={`field${regErrors.name ? ' field--error' : ''}`}
                  >
                    <label htmlFor="regName">Full Name</label>
                    <input
                      type="text"
                      id="regName"
                      placeholder="Enter your name"
                      value={regName}
                      onChange={(e) => {
                        setRegName(e.target.value);
                        setRegErrors((p) => ({ ...p, name: '' }));
                      }}
                    />
                    {regErrors.name && (
                      <p className="field-error">{regErrors.name}</p>
                    )}
                  </div>

                  {/* Column 2, Row 1: Email Address + Send OTP */}
                  <div
                    className={`field${regErrors.email ? ' field--error' : ''}`}
                  >
                    <label htmlFor="regEmail">
                      <span>Email Address</span>
                      {emailVerified && (
                        <span className="field-verified-tag">Verified ✓</span>
                      )}
                    </label>
                    <div className="input-action-row">
                      <input
                        type="email"
                        id="regEmail"
                        placeholder="Enter your email"
                        value={regEmail}
                        onChange={(e) => handleRegEmailChange(e.target.value)}
                      />
                      <button
                        type="button"
                        className={`otp-action-btn${emailVerified ? ' verified' : ''}`}
                        disabled={otpSending || otpCooldown > 0 || emailVerified}
                        onClick={handleSendOtp}
                      >
                        {emailVerified
                          ? 'Verified'
                          : otpSending
                            ? 'Sending...'
                            : otpCooldown > 0
                              ? `Resend (${otpCooldown}s)`
                              : otpSent
                                ? 'Resend OTP'
                                : 'Send OTP'}
                      </button>
                    </div>
                    {regErrors.email && (
                      <p className="field-error">{regErrors.email}</p>
                    )}
                  </div>

                  {/* Column 1, Row 2: 4-Digit Email OTP */}
                  <div
                    className={`field${regErrors.otp ? ' field--error' : ''}`}
                  >
                    <label htmlFor="regOtp">Email OTP (4-Digit)</label>
                    <div className="input-action-row">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        id="regOtp"
                        placeholder="Enter 4-digit OTP"
                        disabled={!otpSent || emailVerified}
                        value={otpInput}
                        onChange={(e) => {
                          const digitsOnly = e.target.value
                            .replace(/\D/g, '')
                            .slice(0, 4);
                          setOtpInput(digitsOnly);
                          setRegErrors((p) => ({ ...p, otp: '' }));
                        }}
                      />
                      <button
                        type="button"
                        className={`otp-action-btn${emailVerified ? ' verified' : ''}`}
                        disabled={!otpSent || emailVerified || otpVerifying}
                        onClick={handleVerifyOtp}
                      >
                        {emailVerified
                          ? 'Verified ✓'
                          : otpVerifying
                            ? 'Checking...'
                            : 'Verify'}
                      </button>
                    </div>
                    {regErrors.otp ? (
                      <p className="field-error">{regErrors.otp}</p>
                    ) : (
                      devOtpHint && <p className="field-hint">{devOtpHint}</p>
                    )}
                  </div>

                  {/* Column 2, Row 2: Phone Number */}
                  <div
                    className={`field${regErrors.phone ? ' field--error' : ''}`}
                  >
                    <label htmlFor="regPhone">Phone Number</label>
                    <input
                      type="tel"
                      id="regPhone"
                      placeholder="Enter your phone number"
                      value={regPhone}
                      onChange={(e) => {
                        setRegPhone(e.target.value);
                        setRegErrors((p) => ({ ...p, phone: '' }));
                      }}
                    />
                    {regErrors.phone && (
                      <p className="field-error">{regErrors.phone}</p>
                    )}
                  </div>

                  {/* Column 1, Row 3: Password */}
                  <div
                    className={`field${regErrors.password ? ' field--error' : ''}`}
                  >
                    <label htmlFor="regPassword">Password</label>
                    <PasswordInput
                      id="regPassword"
                      placeholder="Enter your password"
                      value={regPassword}
                      onChange={(e) => {
                        setRegPassword(e.target.value);
                        setRegErrors((p) => ({
                          ...p,
                          password: '',
                          confirmPassword: '',
                        }));
                      }}
                    />
                    {regErrors.password && (
                      <p className="field-error">{regErrors.password}</p>
                    )}
                  </div>

                  {/* Column 2, Row 3: Confirm Password */}
                  <div
                    className={`field${regErrors.confirmPassword ? ' field--error' : ''}`}
                  >
                    <label htmlFor="regConfirmPassword">Confirm Password</label>
                    <PasswordInput
                      id="regConfirmPassword"
                      placeholder="Confirm your password"
                      value={regConfirmPassword}
                      onChange={(e) => {
                        setRegConfirmPassword(e.target.value);
                        setRegErrors((p) => ({ ...p, confirmPassword: '' }));
                      }}
                    />
                    {regErrors.confirmPassword && (
                      <p className="field-error">
                        {regErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                <div className="checkbox-wrap">
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={regAgree}
                      onChange={(e) => {
                        setRegAgree(e.target.checked);
                        setRegErrors((p) => ({ ...p, agree: '' }));
                      }}
                    />{' '}
                    I agree to the Terms &amp; Privacy Policy
                  </label>
                  {regErrors.agree && (
                    <p className="field-error">{regErrors.agree}</p>
                  )}
                </div>

                <button type="submit" className="btn-submit" disabled={regBusy}>
                  Create Account
                </button>
                <p
                  className={`form-msg${regMsg.show ? ' show' : ''}`}
                  id="registerMsg"
                  style={{
                    color: regMsg.error ? '#B23A3A' : 'var(--olive-deep)',
                  }}
                >
                  {regMsg.text || 'Account created — welcome to Nazaakat.'}
                </p>
              </form>
            </>
          )}

          {alreadySignedIn && user ? (
            <p className="switch-line" id="switchLine">
              <Link
                to="/user"
                style={{
                  display: 'block',
                  marginBottom: '.55em',
                  color: 'var(--olive-deep)',
                  textDecoration: 'underline',
                }}
              >
                Go to My Dashboard →
              </Link>
              <Link
                to={redirectUrl}
                style={{
                  display: 'block',
                  marginBottom: '.8em',
                  color: 'var(--taupe)',
                  textDecoration: 'underline',
                }}
              >
                Continue shopping →
              </Link>
              <button type="button" id="signOutBtn" onClick={logout}>
                Sign Out
              </button>
            </p>
          ) : (
            mode !== 'forgot' && (
              <p className="switch-line" id="switchLine">
                {mode === 'login' ? (
                  <>
                    New here?{' '}
                    <button
                      type="button"
                      id="switchToRegister"
                      onClick={() => switchMode('register')}
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already a member?{' '}
                    <button
                      type="button"
                      id="switchToLogin"
                      onClick={() => switchMode('login')}
                    >
                      Sign in
                    </button>
                  </>
                )}
              </p>
            )
          )}

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
