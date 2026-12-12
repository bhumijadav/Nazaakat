import { useState } from 'react';
import { EyeClosedIcon, EyeOpenIcon } from './Icons';

export function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  required = false,
  minLength,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="pw-wrap">
      <input
        type={visible ? 'text' : 'password'}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
      />
      <button
        type="button"
        className="pw-toggle"
        aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible((prev) => !prev)}
      >
        {visible ? (
          <EyeClosedIcon />
        ) : (
          <EyeOpenIcon />
        )}
      </button>
    </div>
  );
}
