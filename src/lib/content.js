import { loadPosts } from '../../lib/whiz.mjs';
import { validateEntries } from '../../lib/model.mjs';
export const starter = 'pitch',
  title = 'Pitch',
  description =
    'A product landing page assembled from typed Whiz sections with interactive pricing.';
let pending;
export const getPosts = () =>
  (pending ??= loadPosts(starter, { ...process.env, ...import.meta.env }).then(
    validateEntries,
  ));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
