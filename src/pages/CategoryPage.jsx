import { useEffect, useState } from 'react';
import { Breadcrumb } from '../components/category/Breadcrumb';
import { ProductCard } from '../components/category/ProductCard';
import { QuickViewModal } from '../components/category/QuickViewModal';
import { ShopLayout } from '../components/layout/ShopLayout';
import { CATEGORIES_DATA } from '../data/catalog';
import './CategoryPage.css';

export function CategoryPage({ categoryKey }) {
  const category = CATEGORIES_DATA[categoryKey];
  const [qvIndex, setQvIndex] = useState(null);

  useEffect(() => {
    document.title = category.pageTitle;
    setQvIndex(null);
  }, [category.pageTitle, categoryKey]);

  const activeProduct =
    qvIndex !== null ? category.products[qvIndex] : null;

  return (
    <ShopLayout className="category-shell category-page">
      <Breadcrumb label={category.breadcrumbLabel} />

      <section className="page-hero">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          {category.eyebrow}
        </p>
        <h1>{category.heroTitle}</h1>
        <p>{category.heroSubtitle}</p>
      </section>

      <section className="shop-wrap">
        <div className="product-grid" id="productGrid">
          {category.products.map((product, index) => (
            <ProductCard
              key={`${categoryKey}-${product.name}`}
              product={product}
              categoryName={category.categoryName}
              sizeLabel={category.sizeLabel}
              sizes={category.sizes}
              sizeVariant={category.sizeVariant}
              onOpenQuickView={() => setQvIndex(index)}
            />
          ))}
        </div>
      </section>

      <QuickViewModal
        product={activeProduct}
        categoryName={category.categoryName}
        sizeLabel={category.sizeLabel}
        sizes={category.sizes}
        sizeVariant={category.sizeVariant}
        onClose={() => setQvIndex(null)}
      />
    </ShopLayout>
  );
}
