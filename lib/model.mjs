const schema = {
  hero: { order: 'number' },
  feature: { order: 'number' },
  plan: {
    order: 'number',
    monthly: 'number',
    yearly: 'number',
    perks: 'strings',
  },
  question: { order: 'number' },
};
const safeHttps = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
};
export function validateEntries(posts) {
  const slugs = new Set(posts.map((p) => p.slug));
  if (slugs.size !== posts.length) throw new Error('Duplicate entry slug.');
  for (const post of posts) {
    const m = post.metadata,
      fields = schema[m.kind];
    if (!fields) throw new Error('Unknown content kind.');
    for (const [key, type] of Object.entries(fields)) {
      const value = m[key];
      const ok =
        type === 'number'
          ? Number.isFinite(value)
          : type === 'strings'
            ? Array.isArray(value) &&
              value.every((v) => typeof v === 'string' && v.trim())
            : type === 'array'
              ? Array.isArray(value)
              : type === 'object'
                ? value && typeof value === 'object' && !Array.isArray(value)
                : typeof value === 'string' && value.trim();
      if (!ok) throw new Error('Invalid ' + key + ' for ' + post.slug);
    }
    if (m.related?.some((s) => !slugs.has(s) || s === post.slug))
      throw new Error('Invalid related entry.');
    if (
      m.kind === 'plan' &&
      (!Number.isSafeInteger(m.monthly) ||
        !Number.isSafeInteger(m.yearly) ||
        m.monthly < 0 ||
        m.yearly < 0)
    )
      throw new Error('Invalid plan price.');
  }
  if (posts.filter((p) => p.metadata.kind === 'hero').length !== 1)
    throw new Error('Expected one campaign hero.');
  return posts;
}
