import { Link } from 'react-router-dom';
import { HOME_CATEGORIES } from '../../data/catalog';

export function CategoriesSection() {
  return (
    <section className="categories" id="categories">
      <div className="section-head reveal">
        <p className="eyebrow center" style={{ justifyContent: 'center' }}>
          Shop By Category
        </p>
        <h2>Curated For Every Occasion</h2>
        <p>
          Four essentials, endlessly restyled — each piece made to move with
          you, from morning errands to evening gatherings.
        </p>
      </div>
      <div className="cat-grid">
        {HOME_CATEGORIES.map((cat) => (
          <Link key={cat.key} to={cat.to} className="cat-card reveal">
            <div className="arch">
              <img
                src={cat.image}
                alt={cat.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <h3>{cat.title}</h3>
            {cat.subtitle && <span>{cat.subtitle}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}
