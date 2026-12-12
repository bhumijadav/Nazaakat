import { Link } from 'react-router-dom';

export function Breadcrumb({ label }) {
  return (
    <div className="breadcrumb">
      <Link to="/#home">Home</Link>
      <span>/</span>
      <Link to="/#categories">Collection</Link>
      <span>/</span>
      {label}
    </div>
  );
}
