import { Link } from 'react-router-dom';

export function Logo({ to, subtitle = 'By Saniya', bold = false }) {
  const content = (
    <>
      {bold ? <b>Nazaakat</b> : 'Nazaakat'}
      <small>{subtitle}</small>
    </>
  );

  if (to) {
    return (
      <Link to={to} className="logo">
        {content}
      </Link>
    );
  }

  return <div className="logo">{content}</div>;
}
