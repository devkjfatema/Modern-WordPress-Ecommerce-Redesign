import { icon, Button, SectionLabel } from '../components.js';
import { formatPrice } from '../catalog.js';
import { getLines, updateQty, remove, getSubtotal, getCount } from '../cart.js';

function row(label, value, opts = {}) {
  const { bold, muted } = opts;
  return `<div class="flex items-center justify-between">
    <dt class="${muted ? 'text-muted' : 'text-white/80'}">${label}</dt>
    <dd class="${bold ? 'text-lg text-brass' : muted ? 'text-muted' : 'text-white'}">${value}</dd>
  </div>`;
}

export function renderCart() {
  const lines = getLines();

  if (!lines.length) {
    return `<div class="mx-auto max-w-2xl px-5 py-32 text-center">
      ${icon('shoppingBag', 56, 'mx-auto text-white/20')}
      <h1 class="mt-8 font-serif text-4xl text-white">Your cart is empty</h1>
      <p class="mt-3 text-muted">Discover cabinetry made to be admired — and made to last.</p>
      ${Button({ to: '/category', size: 'lg', className: 'mt-9', children: 'Explore Collections' })}
    </div>`;
  }

  const subtotal = getSubtotal();
  const count = getCount();
  const shipping = 0;
  const estTax = Math.round(subtotal * 0.08);

  return `
  <div class="mx-auto max-w-7xl px-5 md:px-8 py-14">
    ${SectionLabel(`${count} ${count === 1 ? 'Item' : 'Items'}`)}
    <h1 class="mt-4 font-serif text-4xl text-white md:text-5xl">Your Cart</h1>

    <div class="mt-10 grid gap-12 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <div class="border-t border-white/8" id="cart-lines">
          ${lines.map((line) => `
          <div class="cart-line flex gap-5 border-b border-white/8 py-6" data-key="${line.key}">
            <a href="#/product/${line.product.slug}" class="h-28 w-24 shrink-0 overflow-hidden bg-navy-light">
              <img src="${line.product.image}" alt="${line.product.name}" class="h-full w-full object-cover" />
            </a>
            <div class="flex flex-1 flex-col">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <a href="#/product/${line.product.slug}" class="font-serif text-xl text-white hover:text-brass">${line.product.name}</a>
                  <p class="mt-1 text-xs uppercase tracking-widest text-muted">Finish: ${line.finish}</p>
                </div>
                <button data-remove="${line.key}" class="text-muted hover:text-red-400" aria-label="Remove ${line.product.name}">${icon('x', 18)}</button>
              </div>
              <div class="mt-auto flex items-end justify-between pt-4">
                <div class="flex items-center border border-white/15">
                  <button data-dec="${line.key}" class="px-3 py-2 text-white hover:text-brass" aria-label="Decrease quantity">${icon('minus', 14)}</button>
                  <span class="w-9 text-center text-sm text-white">${line.qty}</span>
                  <button data-inc="${line.key}" class="px-3 py-2 text-white hover:text-brass" aria-label="Increase quantity">${icon('plus', 14)}</button>
                </div>
                <p class="text-lg text-brass">${formatPrice(line.qty * line.unitPrice)}</p>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <a href="#/category" class="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted hover:text-brass">
          ← Continue shopping
        </a>
      </div>

      <aside class="lg:col-span-1">
        <div class="sticky top-28 border border-white/8 bg-navy p-8">
          <h2 class="font-serif text-2xl text-white">Order Summary</h2>
          <dl class="mt-6 space-y-4 text-sm">
            ${row('Subtotal', formatPrice(subtotal))}
            ${row('Est. delivery', 'Quoted separately', { muted: true })}
            ${row('Est. tax', formatPrice(estTax), { muted: true })}
            <div class="border-t border-white/10 pt-4">
              ${row('Estimated total', formatPrice(subtotal + shipping + estTax), { bold: true })}
            </div>
          </dl>
          ${Button({ to: '/checkout', size: 'lg', className: 'mt-8 w-full', children: `Checkout ${icon('arrowRight', 16)}` })}
          <p class="mt-5 flex items-center justify-center gap-2 text-xs text-muted">
            ${icon('shieldCheck', 14, 'text-brass')} Secure checkout · Guest checkout available
          </p>
        </div>
      </aside>
    </div>
  </div>`;
}

export function mountCart(root, rerender) {
  root.querySelectorAll('[data-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.inc;
      const line = getLines().find((l) => l.key === key);
      if (line) updateQty(key, line.qty + 1);
      rerender();
    });
  });
  root.querySelectorAll('[data-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.dec;
      const line = getLines().find((l) => l.key === key);
      if (line) updateQty(key, line.qty - 1);
      rerender();
    });
  });
  root.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      remove(btn.dataset.remove);
      rerender();
    });
  });
}
