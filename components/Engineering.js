"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";

// Illustrative demo data only: sample products and a sample discount. Not client data or results.
const PRODUCTS = [
  { id: "a", name: "Sample product A", price: 24 },
  { id: "b", name: "Sample product B", price: 32 },
  { id: "c", name: "Sample product C", price: 18 },
  { id: "d", name: "Sample product D", price: 40 },
];
const MAX = 3;
const SUB_DISCOUNT = 0.1;

export default function Engineering() {
  const [picked, setPicked] = useState(["a", "c"]);
  const [subscribe, setSubscribe] = useState(false);
  const [open, setOpen] = useState(false);

  const toggle = (id) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < MAX ? [...p, id] : p));

  const subtotal = PRODUCTS.filter((p) => picked.includes(p.id)).reduce((s, p) => s + p.price, 0);
  const total = subscribe ? subtotal * (1 - SUB_DISCOUNT) : subtotal;

  return (
    <section id="engineering" className="border-y border-line bg-panel/40" aria-labelledby="eng-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32">
        <SectionHeading
          id="eng-title"
          eyebrow="07 · Engineering"
          title="Try the kind of storefront features I build."
          text="A small interactive demo of multiple-product selection, a subscription option and a popup: the same kinds of functionality I've built on Shopify stores. Sample products and prices only."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass rounded-3xl p-5 sm:p-8">
            <h3 className="font-display text-2xl">Build your bundle</h3>
            <p className="mt-1 text-sm text-mute">Choose up to {MAX} products.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {PRODUCTS.map((p) => {
                const on = picked.includes(p.id);
                const locked = !on && picked.length >= MAX;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      disabled={locked}
                      onClick={() => toggle(p.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition disabled:opacity-50 ${
                        on ? "border-accent bg-accent/10" : "border-line hover:border-bone"
                      }`}
                    >
                      <span>
                        <span className="block font-semibold">{p.name}</span>
                        <span className="text-sm text-mute">${p.price}</span>
                      </span>
                      <span aria-hidden className={`grid h-6 w-6 place-items-center rounded-full border text-xs ${on ? "border-accent bg-accent text-onaccent" : "border-line"}`}>
                        {on ? "✓" : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-2xl border border-line p-4">
              <input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} className="h-5 w-5 accent-[var(--color-accent)]" />
              <span>
                <span className="block font-semibold">Subscribe and save {SUB_DISCOUNT * 100}%</span>
                <span className="text-sm text-mute">Demo subscription option</span>
              </span>
            </label>
          </div>

          <div className="glass flex flex-col justify-between rounded-3xl p-5 sm:p-8">
            <div role="status" aria-live="polite">
              <p className="eyebrow">Your bundle</p>
              <p className="font-display mt-3 text-5xl">${total.toFixed(2)}</p>
              <p className="mt-2 text-sm text-mute">
                {picked.length} of {MAX} selected{subscribe ? " · subscription applied" : ""}
              </p>
            </div>
            <button type="button" className="btn btn-primary mt-8 w-full" disabled={picked.length === 0} onClick={() => setOpen(true)}>
              Add bundle to cart
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="demo-pop">
          <div className="glass w-full max-w-sm rounded-3xl p-6 text-center">
            <h3 id="demo-pop" className="font-display text-2xl">Added to cart</h3>
            <p className="mt-2 text-sm text-mute">This is a demo popup. Nothing was purchased.</p>
            <button type="button" autoFocus className="btn btn-primary mt-6 w-full" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
