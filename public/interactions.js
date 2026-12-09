const features = [...document.querySelectorAll('[data-feature-tab]')],
  panels = [...document.querySelectorAll('[data-feature-panel]')];
if (features.length) {
  function select(id) {
    for (const b of features)
      b.setAttribute('aria-pressed', String(b.dataset.featureTab === id));
    for (const p of panels) p.hidden = p.dataset.featurePanel !== id;
  }
  features.forEach((b) =>
    b.addEventListener('click', () => select(b.dataset.featureTab)),
  );
  select(features[0].dataset.featureTab);
}
for (const b of document.querySelectorAll('[data-billing]'))
  b.addEventListener('click', () => {
    const period = b.dataset.billing;
    for (const other of document.querySelectorAll('[data-billing]'))
      other.setAttribute('aria-pressed', String(b === other));
    for (const price of document.querySelectorAll('[data-price]'))
      price.textContent = '€' + price.dataset[period];
    for (const label of document.querySelectorAll('[data-period]'))
      label.textContent = period === 'yearly' ? 'billed yearly' : 'per month';
  });
