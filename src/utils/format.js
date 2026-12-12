export function slug(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

export function calcDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round((1 - price / originalPrice) * 100);
}

const LEGACY_MEDIA_PREFIX = [
  [/^c\d+(?:-\d+)?\.jpe?g$/i, '/images/products/abayas/'],
  [/^h\d+(?:-\d+)?\.jpe?g$/i, '/images/products/hijabs/'],
  [/^b\d+(?:-\d+)?\.jpe?g$/i, '/images/products/bags/'],
  [/^a\d+(?:-\d+)?\.jpe?g$/i, '/images/products/accessories/'],
  [/^(hero|handcraft)\.jpe?g$/i, '/images/hero/'],
  [/^(Abhaya|Hijab|Bags)\.jpe?g$|^acc\.jpg$/i, '/images/categories/'],
  [/^video\d+\.mp4$/i, '/videos/story/'],
];

export function assetUrl(src) {
  if (!src) return '';
  if (src.startsWith('/') || src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  const clean = src.replace(/^\.\//, '');
  for (const [pattern, prefix] of LEGACY_MEDIA_PREFIX) {
    if (pattern.test(clean)) return `${prefix}${clean}`;
  }
  return `/${clean}`;
}
