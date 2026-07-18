import { icon, Button, SectionLabel, ProductCard, observeReveals } from '../components.js';
import { getProduct, products, formatPrice } from '../catalog.js';
import { add as addToCart } from '../cart.js';

let state = { activeImg: 0, finish: null, qty: 1, added: false, lastSlug: null };

function getSlug() {
  const path = location.hash.slice(1).split('?')[0]; // "/product/slug"
  const parts = path.split('/').filter(Boolean); // ["product", "slug"]
  return parts[1] || '';
}

export function renderProduct() {
  const slug = getSlug();
  if (state.lastSlug !== slug) {
    state = { activeImg: 0, finish: null, qty: 1, added: false, lastSlug: slug };
  }
  const product = getProduct(slug);

  if (!product) {
    return `<div class="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 class="font-serif text-4xl text-white">Piece not found</h1>
      ${Button({ to: '/category', variant: 'outline', className: 'mt-8', children: 'Back to Collections' })}
    </div>`;
  }

  if (state.finish === null) state.finish = product.finishes[0].name;

  const related = products.filter((p) => p.id !== product.id && p.collection === product.collection).slice(0, 3);
  const fallbackRelated = related.length ? related : products.filter((p) => p.id !== product.id).slice(0, 3);

  return `
  <div class="w-full">
    <div class="mx-auto max-w-7xl px-5 md:px-8 pt-8">
      <button id="back-btn" class="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted hover:text-brass">
        ${icon('arrowLeft', 14)} Back
      </button>
    </div>

    <div class="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 py-10 lg:grid-cols-2">
      <div>
        <div class="relative aspect-square overflow-hidden bg-navy-light">
          <img id="gallery-main-img" src="${product.images[state.activeImg]}" alt="${product.name} view ${state.activeImg + 1}" class="fade-in h-full w-full object-cover" />
        </div>
        <div class="mt-4 flex gap-3" id="gallery-thumbs">
          ${product.images.map((img, i) => `
          <button data-idx="${i}" class="h-20 w-20 overflow-hidden border transition-colors ${state.activeImg === i ? 'border-brass' : 'border-white/10 hover:border-white/30'}" aria-label="View image ${i + 1}">
            <img src="${img}" alt="" class="h-full w-full object-cover" />
          </button>`).join('')}
        </div>
      </div>

      <div class="lg:pt-4">
        ${SectionLabel(product.style)}
        <h1 class="mt-4 font-serif text-4xl text-white md:text-5xl">${product.name}</h1>
        <p class="mt-3 text-2xl text-brass">From ${formatPrice(product.priceFrom)}</p>
        <p class="mt-6 leading-relaxed text-muted">${product.blurb}</p>

        <div class="mt-9">
          <p class="text-xs uppercase tracking-luxe text-white">Finish — <span class="text-brass" id="finish-label">${state.finish}</span></p>
          <div class="mt-4 flex gap-4" id="finish-swatches">
            ${product.finishes.map((f) => `
            <button data-finish="${f.name}" class="relative h-11 w-11 rounded-full border transition-transform hover:scale-105 ${state.finish === f.name ? 'border-brass' : 'border-white/15'}" style="background-color:${f.hex}" aria-label="${f.name}" aria-pressed="${state.finish === f.name}">
              ${state.finish === f.name ? `<span class="absolute -inset-1.5 rounded-full border border-brass/50"></span>` : ''}
            </button>`).join('')}
          </div>
        </div>

        <div class="mt-9 flex flex-wrap items-center gap-4">
          <div class="flex items-center border border-white/15">
            <button id="qty-dec" class="px-4 py-4 text-white hover:text-brass" aria-label="Decrease quantity">${icon('minus', 16)}</button>
            <span class="w-10 text-center text-white" id="qty-value">${state.qty}</span>
            <button id="qty-inc" class="px-4 py-4 text-white hover:text-brass" aria-label="Increase quantity">${icon('plus', 16)}</button>
          </div>
          ${Button({
            size: 'lg',
            className: 'flex-1 min-w-[200px]',
            attrs: 'id="add-to-cart-btn"',
            children: state.added ? `${icon('check', 16)} Added to Cart` : `${icon('shoppingBag', 16)} Add to Cart`
          })}
        </div>
        ${Button({ to: '/quote', variant: 'outline', size: 'md', className: 'mt-4 w-full', children: 'Request a Bespoke Quote' })}

        <div class="mt-8 grid grid-cols-2 gap-4 border-t border-white/8 pt-8">
          <div class="flex items-center gap-3 text-sm text-muted">${icon('truck', 18, 'text-brass')} White-glove delivery</div>
          <div class="flex items-center gap-3 text-sm text-muted">${icon('ruler', 18, 'text-brass')} Made to your dimensions</div>
        </div>

        <div class="mt-8">
          <h2 class="text-xs uppercase tracking-luxe text-brass">Specifications</h2>
          <dl class="mt-4 divide-y divide-white/8 border-t border-white/8">
            ${product.specs.map((s) => `
            <div class="flex justify-between py-3 text-sm">
              <dt class="text-muted">${s.label}</dt>
              <dd class="text-white text-right">${s.value}</dd>
            </div>`).join('')}
          </dl>
        </div>
      </div>
    </div>

    <section class="mx-auto max-w-7xl px-5 md:px-8 py-20">
      <div class="flex items-end justify-between">
        <h2 class="font-serif text-3xl text-white md:text-4xl">You may also like</h2>
        <a href="#/category" class="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-brass">
          View All ${icon('arrowRight', 16, 'transition-transform group-hover:translate-x-1')}
        </a>
      </div>
      <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        ${fallbackRelated.map((p, i) => ProductCard(p, i)).join('')}
      </div>
    </section>
  </div>`;
}

export function mountProduct(root, rerender) {
  observeReveals(root);
  const product = getProduct(getSlug());
  if (!product) return;

  const backBtn = root.querySelector('#back-btn');
  if (backBtn) backBtn.addEventListener('click', () => history.back());

  root.querySelectorAll('#gallery-thumbs [data-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeImg = Number(btn.dataset.idx);
      rerender();
    });
  });

  root.querySelectorAll('#finish-swatches [data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.finish = btn.dataset.finish;
      rerender();
    });
  });

  const qtyDec = root.querySelector('#qty-dec');
  const qtyInc = root.querySelector('#qty-inc');
  if (qtyDec) qtyDec.addEventListener('click', () => { state.qty = Math.max(1, state.qty - 1); rerender(); });
  if (qtyInc) qtyInc.addEventListener('click', () => { state.qty = state.qty + 1; rerender(); });

  const addBtn = root.querySelector('#add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addToCart(product, state.finish, state.qty);
      state.added = true;
      rerender();
      setTimeout(() => {
        state.added = false;
        rerender();
      }, 2200);
    });
  }
}
