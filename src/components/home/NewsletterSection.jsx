import { useState } from 'react';
import {
  clampWords,
  countWords,
  validateEmail,
  validateMessage,
  validateName,
  validatePhone,
} from '../../utils/validation';

const MAX_WORDS = 500;

export function NewsletterSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const wordCount = countWords(message);

  const handleMessageChange = (e) => {
    const raw = e.target.value;
    const words = countWords(raw);
    const nextValue = words > MAX_WORDS ? clampWords(raw, MAX_WORDS) : raw;
    setMessage(nextValue);
    setSubmitted(false);
    setErrors((prev) => ({
      ...prev,
      message:
        words > MAX_WORDS
          ? `Maximum ${MAX_WORDS} words allowed.`
          : '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const phoneErr = validatePhone(phone);
    const msgErr = validateMessage(message, MAX_WORDS);

    if (nameErr) errs.name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (phoneErr) errs.phone = phoneErr;
    if (msgErr) errs.message = msgErr;

    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSubmitted(false);
      return;
    }

    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section className="newsletter" id="newsletter">
      <p className="eyebrow">Stay In Touch</p>
      <h2>Join The Nazaakat Circle</h2>
      <p>
        New arrivals, restock notices and the occasional note from Saniya on
        what&apos;s coming next — no noise, just nazaakat.
      </p>
      <form noValidate onSubmit={handleSubmit}>
        <div className="n-fields">
          <div className={`n-field${errors.name ? ' n-field--error' : ''}`}>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSubmitted(false);
                setErrors((p) => ({ ...p, name: '' }));
              }}
            />
            {errors.name && <div className="n-error">{errors.name}</div>}
          </div>

          <div className={`n-field${errors.email ? ' n-field--error' : ''}`}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
                setErrors((p) => ({ ...p, email: '' }));
              }}
            />
            {errors.email && <div className="n-error">{errors.email}</div>}
          </div>

          <div className={`n-field${errors.phone ? ' n-field--error' : ''}`}>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSubmitted(false);
                setErrors((p) => ({ ...p, phone: '' }));
              }}
            />
            {errors.phone && <div className="n-error">{errors.phone}</div>}
          </div>

          <div className={`n-field${errors.message ? ' n-field--error' : ''}`}>
            <textarea
              rows={3}
              placeholder="Enter your message (max 500 words)"
              value={message}
              onChange={handleMessageChange}
            />
            <div className="n-field-meta">
              {errors.message && (
                <div className="n-error" style={{ padding: 0 }}>
                  {errors.message}
                </div>
              )}
              <div
                className={`n-word-count${wordCount >= MAX_WORDS ? ' limit' : ''}`}
              >
                {wordCount} / {MAX_WORDS} words
              </div>
            </div>
          </div>
        </div>
        <button type="submit" className="n-submit">
          {submitted ? 'Thank You' : 'Subscribe'}
        </button>
      </form>
    </section>
  );
}
