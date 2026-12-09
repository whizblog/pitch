import { read, save, download } from './device.js';
const plans = [...document.querySelectorAll('input[name=plan]')],
  seats = document.getElementById('plan-seats'),
  billing = document.getElementById('plan-billing');
let estimate = '';
const money = (n) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);
function update() {
  if (!seats.validity.valid) return;
  const plan = plans.find((p) => p.checked);
  if (!plan) return;
  const n = Number(seats.value),
    monthly = Number(plan.dataset.monthly) * n,
    yearly = Number(plan.dataset.yearly) * n,
    total = billing.value === 'monthly' ? monthly : yearly;
  document.getElementById('quote-plan').textContent = plan.dataset.title;
  document.getElementById('quote-seats').textContent = n;
  document.getElementById('quote-period').textContent =
    billing.value === 'monthly' ? 'Monthly' : 'Annual';
  document.getElementById('quote-annual').textContent = money(
    billing.value === 'monthly' ? monthly * 12 : yearly,
  );
  document.getElementById('quote-savings').textContent = money(
    monthly * 12 - yearly,
  );
  document.getElementById('quote-total').textContent = money(total);
  document.getElementById('quote-unit').textContent =
    billing.value === 'monthly'
      ? 'per month for all seats'
      : 'per year for all seats';
  estimate = [
    plan.dataset.title,
    n + ' seats',
    billing.value + ' billing',
    money(total) + ' per billing period',
    money(billing.value === 'monthly' ? monthly * 12 : yearly) +
      ' annual total',
    'Fictional estimate. No purchase.',
  ].join('\n');
}
for (const p of plans) p.addEventListener('change', update);
seats.addEventListener('input', update);
billing.addEventListener('change', update);
document.getElementById('export-quote').addEventListener('click', () => {
  if (seats.validity.valid) download('margin-estimate.txt', estimate);
});
update();
