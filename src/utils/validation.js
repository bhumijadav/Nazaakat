const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[A-Za-z][A-Za-z\s.'-]{1,59}$/;
const PHONE_CHARS_RE = /^[0-9+\s()-]{7,20}$/;

export function countWords(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function clampWords(text, maxWords = 500) {
  const str = String(text || '');
  const tokens = str.match(/\S+|\s+/g);
  if (!tokens) return str;
  let words = 0;
  let out = '';
  for (const tok of tokens) {
    if (/\S/.test(tok)) {
      if (words >= maxWords) break;
      words += 1;
    }
    out += tok;
  }
  return out;
}

export function validateName(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Please enter your name.';
  if (!NAME_RE.test(trimmed)) {
    return 'Name must be at least 2 letters (letters and spaces only).';
  }
  return '';
}

export function validateEmail(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Please enter your email address.';
  if (!EMAIL_RE.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validatePhone(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Please enter your phone number.';
  const digits = trimmed.replace(/\D/g, '');
  if (!PHONE_CHARS_RE.test(trimmed) || digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid 10–15 digit phone number.';
  }
  return '';
}

export function validatePassword(value, { minLength = 6, checkMin = true } = {}) {
  const str = String(value || '');
  if (!str) return 'Please enter your password.';
  if (checkMin && str.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.';
  if (confirmPassword !== password) return 'Passwords do not match.';
  return '';
}

export function validateOtp(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Please enter the 4-digit OTP.';
  if (!/^\d{4}$/.test(trimmed)) return 'OTP must be exactly 4 digits.';
  return '';
}

export function validateMessage(value, maxWords = 500) {
  const words = countWords(value);
  if (words === 0) return 'Please enter your message.';
  if (words > maxWords) return `Message cannot exceed ${maxWords} words.`;
  return '';
}

export function validateRequired(value, label = 'This field') {
  if (!String(value || '').trim()) return `${label} is required.`;
  return '';
}

export function validatePincode(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Please enter PIN code.';
  if (!/^[A-Za-z0-9\s-]{4,10}$/.test(trimmed)) {
    return 'Please enter a valid PIN code.';
  }
  return '';
}
