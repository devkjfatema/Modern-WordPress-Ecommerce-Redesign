import { icon, Button, SectionLabel } from '../components.js';
import { formatPrice } from '../catalog.js';
import { getLines, getSubtotal, clear as clearCart } from '../cart.js';

let state = { mode: 'guest', values: {}, errors: {}, placing: false, done: false, orderNumber: null };

function resetState() {
  state = { mode: 'guest', values: {}, errors: {}, placing: false, done: false, orderNumber: null };
}

const REQUIRED = ['email', 'firstName', 'lastName', 'address', 'city', 'zip', 'cardName', 'cardNumber', 'exp', 'cvc'];

function validate() {
  const v = state.values;
  const e = {};
  REQUIRED.forEach((f) => {
    if (!v[f] || !v[f].trim()) e[f] = 'Required';
  });
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email';
  if (v.cardNumber && v.cardNumber.replace(/\s/g, '').length < 15) e.cardNumber = 'Enter a valid card number';
  if (state.mode === 'account' && (!v.password || !v.password.trim())) e.password = 'Required';
  state.errors = e;
  return Object.keys(e).length === 0;
}

function field(name, label, opts = {}) {
  const { type = 'text', placeholder = '' } = opts;
  const value = state.values[name] || '';
  const error = state.errors[name];
  return `<label class="block" data-error="${error ? 'true' : 'false'}">
    <span class="mb-2 block text-xs uppercase tracking-widest text-white/80">${label}</span>
    <input type="${type}" data-field="${name}" value="${value}" placeholder="${placeholder}"
      class="w-full border bg-ink px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors ${error ? 'border-red-500/70' : 'border-white/12 focus:border-brass'}" />
    ${error ? `<span class="mt-1.5 block text-xs text-red-400">${error}</span>` : ''}
  </label>`;
}

function section(step, title, inner) {
  return `<section class="border border-white/8 bg-navy/40 p-6 md:p-8">
    <h2 class="flex items-center gap-3 font-serif text-2xl text-white">
      <span class="flex h-8 w-8 items-center justify-center rounded-full border border-brass/40 text-sm text-brass">${step}</span>
      ${title}
    </h2>
    <div class="mt-6">${inner}</div>
  </section>`;
}

function modeCard(active, mode, iconName, title, desc) {
  return `<button type="button" data-mode="${mode}" class="flex items-start gap-3 border p-4 text-left transition-colors ${active ? 'border-brass bg-brass/5' : 'border-white/12 hover:border-white/30'}">
    ${icon(iconName, 20, active ? 'text-brass' : 'text-muted')}
    <span>
      <span class="block text-sm text-white">${title}</span>
      <span class="block text-xs text-muted">${desc}</span>
    </span>
  </button>`;
}

function doneView() {
  const email = state.values.email || 'your email';
  return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
    <div class="pop-in">${icon('checkCircle', 64, 'mx-auto text-brass')}</div>
    <h1 class="mt-8 font-serif text-4xl text-white md:text-5xl">Order confirmed</h1>
    <p class="mt-3 text-muted">
      Order <span class="text-brass">#TMC-${state.orderNumber}</span> is confirmed.
      A receipt is on its way to ${email}. Our team will contact you to schedule your bespoke build.
    </p>
    ${Button({ to: '/', size: 'lg', className: 'mt-9', children: 'Back to Home' })}
  </div>`;
}

export function renderCheckout() {
  if (state.done) return doneView();

  const lines = getLines();
  if (!lines.length) {
    return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
      <h1 class="font-serif text-4xl text-white">Nothing to check out</h1>
      <p class="mt-3 text-muted">Your cart is empty.</p>
      ${Button({ to: '/category', size: 'lg', className: 'mt-9', children: 'Explore Collections' })}
    </div>`;
  }

  const subtotal = getSubtotal();
  const estTax = Math.round(subtotal * 0.08);
  const total = subtotal + estTax;

  return `
  <div class="mx-auto max-w-7xl px-5 md:px-8 py-14">
    <div class="flex items-center justify-between">
      <div>
        ${SectionLabel('Secure Checkout')}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-5xl">Checkout</h1>
      </div>
      <span class="hidden items-center gap-2 text-xs uppercase tracking-widest text-muted sm:flex">
        ${icon('lock', 14, 'text-brass')} SSL Encrypted
      </span>
    </div>

    <form id="checkout-form" novalidate class="mt-10 grid gap-12 lg:grid-cols-3">
      <div class="space-y-8 lg:col-span-2">
        ${section('1', 'How would you like to check out?', `
          <div class="grid gap-3 sm:grid-cols-2">
            ${modeCard(state.mode === 'guest', 'guest', 'user', 'Guest checkout', 'No account needed — fastest way to order.')}
            ${modeCard(state.mode === 'account', 'account', 'mail', 'Create an account', 'Track orders & save your details.')}
          </div>
          <div class="mt-6 grid gap-6 sm:grid-cols-2">
            ${field('email', 'Email', { type: 'email', placeholder: 'jane@email.com' })}
            ${state.mode === 'account' ? field('password', 'Create password', { type: 'password', placeholder: '••••••••' }) : ''}
          </div>
        `)}

        ${section('2', 'Shipping address', `
          <div class="grid gap-6 sm:grid-cols-2">
            ${field('firstName', 'First name')}
            ${field('lastName', 'Last name')}
            <div class="sm:col-span-2">${field('address', 'Address', { placeholder: '123 Oakwood Lane' })}</div>
            ${field('city', 'City')}
            ${field('zip', 'ZIP / Postcode')}
          </div>
        `)}

        ${section('3', 'Payment', `
          <div class="grid gap-6 sm:grid-cols-2">
            <div class="sm:col-span-2">${field('cardName', 'Name on card')}</div>
            <div class="sm:col-span-2">${field('cardNumber', 'Card number', { placeholder: '1234 5678 9012 3456' })}</div>
            ${field('exp', 'Expiry (MM/YY)', { placeholder: '08/29' })}
            ${field('cvc', 'CVC', { placeholder: '123' })}
          </div>
          <p class="mt-4 flex items-center gap-2 text-xs text-muted">
            ${icon('shieldCheck', 14, 'text-brass')} This is a design prototype — no real payment is processed.
          </p>
        `)}
      </div>

      <aside class="lg:col-span-1">
        <div class="sticky top-28 border border-white/8 bg-navy p-8">
          <h2 class="font-serif text-2xl text-white">Your order</h2>
          <div class="mt-6 space-y-4">
            ${lines.map((l) => `
            <div class="flex gap-3">
              <div class="relative h-16 w-14 shrink-0 overflow-hidden bg-navy-light">
                <img src="${l.product.image}" alt="${l.product.name}" class="h-full w-full object-cover" />
                <span class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brass text-[10px] font-semibold text-ink">${l.qty}</span>
              </div>
              <div class="flex-1">
                <p class="text-sm text-white leading-snug">${l.product.name}</p>
                <p class="text-xs text-muted">${l.finish}</p>
              </div>
              <p class="text-sm text-brass">${formatPrice(l.qty * l.unitPrice)}</p>
            </div>`).join('')}
          </div>
          <dl class="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            <div class="flex justify-between"><dt class="text-muted">Subtotal</dt><dd class="text-white">${formatPrice(subtotal)}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">Delivery</dt><dd class="text-muted">Quoted separately</dd></div>
            <div class="flex justify-between"><dt class="text-muted">Est. tax</dt><dd class="text-white">${formatPrice(estTax)}</dd></div>
            <div class="flex justify-between border-t border-white/10 pt-3"><dt class="text-white">Total</dt><dd class="text-lg text-brass">${formatPrice(total)}</dd></div>
          </dl>
          ${Button({ type: 'submit', size: 'lg', disabled: state.placing, className: 'mt-8 w-full', children: state.placing ? 'Placing order…' : `Place Order · ${formatPrice(total)}` })}
          <a href="#/cart" class="mt-4 block text-center text-xs uppercase tracking-widest text-muted hover:text-brass">Return to cart</a>
        </div>
      </aside>
    </form>
  </div>`;
}

export function mountCheckout(root, rerender) {
  const form = root.querySelector('#checkout-form');
  if (!form) return;

  form.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      rerender();
    });
  });

  form.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.dataset.field;
    el.addEventListener('input', (e) => {
      state.values[key] = e.target.value;
      if (state.errors[key]) {
        state.errors[key] = '';
        rerender();
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      rerender();
      requestAnimationFrame(() => {
        const firstError = document.querySelector('[data-error="true"]');
        firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }
    state.placing = true;
    rerender();
    setTimeout(() => {
      state.placing = false;
      state.done = true;
      state.orderNumber = Math.floor(100000 + Math.random() * 900000);
      clearCart();
      rerender();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1600);
  });
}

export function resetCheckoutState() {
  resetState();
}
