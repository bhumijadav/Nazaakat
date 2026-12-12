import { useEffect, useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { calcDiscountPercent, formatINR, slug } from '../../utils/format';
import { HeartIcon } from '../common/Icons';

export function QuickViewModal({
  product,
  categoryName,
  sizeLabel,
  sizes,
  sizeVariant,
  onClose,
}) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    showToast,
    activeDrawer,
  } = useShop();

  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product ? product.colors[0] : null
  );
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const [added, setAdded] = useState(false);

  const isOpen = Boolean(product);

  useEscapeKey(onClose, isOpen);

  useEffect(() => {
    if (product) {
      setSlideIndex(0);
      setSelectedColor(product.colors[0]);
      setSelectedSize(sizes[1]);
      setAdded(false);
    }
  }, [product, sizes]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else if (!activeDrawer) {
      document.body.style.overflow = '';
    }
  }, [isOpen, activeDrawer]);

  if (!product || !selectedColor) {
    return <div className="qv-overlay" id="qvOverlay" />;
  }

  const discountPct = calcDiscountPercent(product.price, product.originalPrice);
  const qvWishId = slug(`${categoryName}-${product.name}`);
  const wishlisted = isWishlisted(qvWishId);

  const goToSlide = (nextIdx) => {
    setSlideIndex(
      (nextIdx + product.gallery.length) % product.gallery.length
    );
  };

  const handleAdd = async () => {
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

  const handleToggleWish = async () => {
    await toggleWishlist({
      productId: qvWishId,
      name: product.name,
      image: product.image,
      price: product.price,
      category: categoryName,
    });
  };

  return (
    <div
      className="qv-overlay open"
      id="qvOverlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="qv-modal">
        <div className="qv-close" onClick={onClose}>
          &times;
        </div>

        <div className="qv-slider">
          <div className="qv-slider-track" id="qvSliderTrack">
            {product.gallery.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${product.name} view ${i + 1}`}
                className={i === slideIndex ? 'active' : ''}
              />
            ))}
          </div>
          <button
            type="button"
            className="qv-arrow prev"
            id="qvPrev"
            aria-label="Previous image"
            onClick={() => goToSlide(slideIndex - 1)}
          >
            &#8249;
          </button>
          <button
            type="button"
            className="qv-arrow next"
            id="qvNext"
            aria-label="Next image"
            onClick={() => goToSlide(slideIndex + 1)}
          >
            &#8250;
          </button>
          <div className="qv-dots" id="qvDots">
            {product.gallery.map((src, i) => (
              <span
                key={src}
                className={i === slideIndex ? 'active' : ''}
                onClick={() => goToSlide(i)}
              />
            ))}
          </div>
        </div>

        <div className="qv-details">
          <h2 id="qvName">{product.name}</h2>
          <div className="qv-tag" id="qvTag">
            {product.tag}
          </div>
          <p className="qv-desc" id="qvDesc">
            {product.description}
          </p>

          <div className="qv-price-row">
            <span className="qv-price" id="qvPrice">
              {formatINR(product.price)}
            </span>
            {discountPct > 0 && (
              <>
                <span className="qv-price-original" id="qvPriceOriginal">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="qv-discount-badge" id="qvDiscountBadge">
                  {discountPct}% Off
                </span>
              </>
            )}
          </div>

          <div className="option-label">
            Colour: <span id="qvColorLabel">{selectedColor.label}</span>
          </div>
          <div className="swatches" id="qvSwatches">
            {product.colors.map((c) => (
              <div
                key={c.key}
                className={`swatch${selectedColor.key === c.key ? ' active' : ''}`}
                style={{ background: c.swatch }}
                title={c.label}
                onClick={() => {
                  setSelectedColor(c);
                  setAdded(false);
                }}
              />
            ))}
          </div>

          <div className="option-label">{sizeLabel}</div>
          <div className={`sizes sizes--${sizeVariant}`} id="qvSizes">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={`size-btn${selectedSize === s ? ' active' : ''}`}
                onClick={() => {
                  setSelectedSize(s);
                  setAdded(false);
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '.8em', marginTop: 0 }}>
            <button
              type="button"
              className={`add-bag-btn${added ? ' added' : ''}`}
              id="qvAddBtn"
              style={{ flex: 1 }}
              onClick={handleAdd}
            >
              {added ? 'Added ✓' : 'Add to Bag'}
            </button>
            <button
              type="button"
              className={`naz-wish-heart${wishlisted ? ' active' : ''}`}
              id="qvWishBtn"
              aria-label="Add to wishlist"
              style={{
                position: 'static',
                width: '46px',
                height: '46px',
                border: '1px solid var(--line)',
              }}
              onClick={handleToggleWish}
            >
              <HeartIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
