import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { formatINR, slug } from '../../utils/format';
import { HeartIcon } from '../common/Icons';

export function ProductCard({
  product,
  categoryName,
  sizeLabel,
  sizes,
  sizeVariant,
  onOpenQuickView,
}) {
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useShop();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const [added, setAdded] = useState(false);

  const wishId = slug(`CATEGORY-${product.name}`);
  const wishlisted = isWishlisted(wishId);

  const handleSelectColor = (color) => {
    setSelectedColor(color);
    setAdded(false);
  };

  const handleSelectSize = (size) => {
    setSelectedSize(size);
    setAdded(false);
  };

  const handleAddToCart = async () => {
    const cartId = slug(
      `${categoryName}-${product.name}-${selectedColor.key}-${selectedSize}`
    );
    const ok = await addToCart({
      productId: cartId,
      name: product.name,
      image: product.image,
      price: product.price,
      color: selectedColor.key,
      size: selectedSize,
      category: categoryName,
      qty: 1,
    });
    if (ok) {
      setAdded(true);
      showToast(
        `${product.name} · ${selectedColor.key} · ${selectedSize} added to bag`
      );
    }
  };

  const handleToggleWishlist = async (e) => {
    e.stopPropagation();
    await toggleWishlist({
      productId: wishId,
      name: product.name,
      image: product.image,
      price: product.price,
      category: categoryName,
    });
  };

  return (
    <div className="product-card">
      <div className="product-img" onClick={onOpenQuickView}>
        <img src={product.image} alt={product.name} />
        <button
          type="button"
          className={`naz-wish-heart${wishlisted ? ' active' : ''}`}
          data-wish-id={wishId}
          aria-label="Add to wishlist"
          onClick={handleToggleWishlist}
        >
          <HeartIcon />
        </button>
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <div className="product-tag">{product.tag}</div>
        <div className="product-price">{formatINR(product.price)}</div>

        <div className="option-label">
          Colour: <span>{selectedColor.label}</span>
        </div>
        <div className="swatches">
          {product.colors.map((c) => (
            <div
              key={c.key}
              className={`swatch${selectedColor.key === c.key ? ' active' : ''}`}
              style={{ background: c.swatch }}
              title={c.label}
              onClick={() => handleSelectColor(c)}
            />
          ))}
        </div>

        <div className="option-label">{sizeLabel}</div>
        <div className={`sizes sizes--${sizeVariant}`}>
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              className={`size-btn${selectedSize === s ? ' active' : ''}`}
              onClick={() => handleSelectSize(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`add-bag-btn${added ? ' added' : ''}`}
          onClick={handleAddToCart}
        >
          {added ? 'Added ✓' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
