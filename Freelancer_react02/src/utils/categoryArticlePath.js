/**
 * Builds a `/category/:id` path from a category title (matches `Route path="/category/:id"`).
 */
export function categoryArticlePath(title) {
  const slug = String(title || 'category')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `/category/${slug || 'category'}`;
}
