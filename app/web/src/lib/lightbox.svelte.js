// Full-screen photo viewer. Any page opens it with the photos it shows and the one tapped.
export const lightbox = $state({ open: false, photos: [], index: 0, alt: '' });

// photos: photo ids, index: the one to show first, alt: what the photos show (for screen readers)
export function openLightbox(photos, index = 0, alt = '') {
  if (!photos?.length) return;
  lightbox.photos = photos;
  lightbox.index = Math.max(0, Math.min(index, photos.length - 1));
  lightbox.alt = alt;
  lightbox.open = true;
}
