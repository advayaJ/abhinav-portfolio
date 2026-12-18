import { Minus, Plus, ShoppingBag, Tag } from 'lucide-react'
import { cn } from '../../lib/utils'

/* ------------------------------------------------------------------ */
/* 03 — Sasta Mart: storefront grid + live cart & discount breakdown    */
/* ------------------------------------------------------------------ */

const PRODUCTS = [
  { name: 'Wireless Headphones', price: 29.99, old: 39.99, hue: 'from-zinc-200 to-zinc-300 dark:from-graphite dark:to-charcoal' },
  { name: 'Running Shoes', price: 18.5, old: 24.0, hue: 'from-stone-200 to-stone-300 dark:from-graphite dark:to-charcoal' },
  { name: 'Smart Watch', price: 45.0, old: 55.0, hue: 'from-slate-200 to-slate-300 dark:from-graphite dark:to-charcoal' },
  { name: 'Desk Lamp', price: 12.75, old: 15.0, hue: 'from-neutral-200 to-neutral-300 dark:from-graphite dark:to-charcoal' },
]

const CART = [
  { name: 'Wireless Headphones', qty: 1, price: 29.99 },
  { name: 'Desk Lamp', qty: 2, price: 12.75 },
]

export function StoreMockup() {
  const subtotal = CART.reduce((s, c) => s + c.qty * c.price, 0)
  const discount = subtotal * 0.1
  const total = subtotal - discount

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface dark:border-linedark dark:bg-charcoal">
      {/* Store header */}
      <div className="flex items-center justify-between border-b border-line bg-card px-3 py-2 dark:border-linedark dark:bg-graphite">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand font-mono text-[8.5px] font-bold text-white dark:bg-white dark:text-coal">
            S
          </span>
          <span className="text-[10.5px] font-bold tracking-tight text-ink dark:text-white">
            Sasta Mart
          </span>
          <span className="hidden rounded-full border border-line px-1.5 py-0.5 font-mono text-[8px] text-ink2 dark:border-linedark dark:text-dim sm:inline">
            live · FakeStore API
          </span>
        </div>
        <span className="relative flex h-5 items-center gap-1 rounded-full bg-ink px-2 font-mono text-[8px] font-medium text-paper dark:bg-white dark:text-coal">
          <ShoppingBag className="h-2.5 w-2.5" aria-hidden />
          Cart · 3
        </span>
      </div>

      <div className="grid grid-cols-[1fr_128px] gap-2.5 p-3 sm:grid-cols-[1fr_150px]">
        {/* Product grid */}
        <div className="grid grid-cols-2 gap-2">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.name}
              className="overflow-hidden rounded-lg border border-line bg-card dark:border-linedark dark:bg-graphite"
            >
              <div className={cn('relative h-12 bg-gradient-to-br', p.hue)}>
                <span
                  className="absolute left-1.5 top-1.5 flex items-center gap-0.5 rounded-full bg-white/85 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-emerald-700 backdrop-blur dark:bg-black/50 dark:text-silver"
                >
                  −{Math.round((1 - p.price / p.old) * 100)}%
                </span>
              </div>
              <div className="p-1.5">
                <p className="truncate text-[8.5px] font-semibold text-ink dark:text-white">{p.name}</p>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="font-mono text-[8px] text-ink2 dark:text-dim">
                    <s className="opacity-60">${p.old.toFixed(2)}</s> ${p.price.toFixed(2)}
                  </span>
                  <span
                    className={cn(
                      'flex h-4 w-4 items-center justify-center rounded-full text-white',
                      i === 0 || i === 3
                        ? 'bg-ink dark:bg-white dark:text-coal'
                        : 'border border-line text-ink2 dark:border-linedark dark:text-dim',
                    )}
                    aria-hidden
                  >
                    {i === 0 || i === 3 ? <Plus className="h-2 w-2" /> : <Plus className="h-2 w-2" />}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart summary */}
        <div className="rounded-lg border border-line bg-card p-2 dark:border-linedark dark:bg-graphite">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink2 dark:text-dim">
            Your cart
          </p>
          <div className="mt-1.5 space-y-1">
            {CART.map((c) => (
              <div key={c.name} className="flex items-start justify-between gap-1">
                <div className="min-w-0">
                  <p className="truncate text-[8px] font-semibold text-ink dark:text-white">{c.name}</p>
                  <p className="font-mono text-[7px] text-ink2 dark:text-dim">× {c.qty}</p>
                </div>
                <span className="shrink-0 font-mono text-[8px] text-ink dark:text-white">
                  ${(c.qty * c.price).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-2 space-y-1 border-t border-dashed border-line pt-1.5 dark:border-linedark">
            <div className="flex justify-between font-mono text-[8px] text-ink2 dark:text-dim">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between rounded bg-emerald-600/10 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-emerald-700 dark:bg-white/10 dark:text-silver">
              <span className="flex items-center gap-1">
                <Tag className="h-2 w-2" aria-hidden /> Discount 10%
              </span>
              <span>−${discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-0.5 font-mono text-[9px] font-bold text-ink dark:text-white">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-line text-ink2 dark:border-linedark dark:text-dim">
              <Minus className="h-2 w-2" aria-hidden />
            </span>
            <span className="flex-1 rounded-full bg-ink py-1 text-center font-mono text-[8px] font-semibold text-paper dark:bg-white dark:text-coal">
              Checkout
            </span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-line text-ink2 dark:border-linedark dark:text-dim">
              <Plus className="h-2 w-2" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
