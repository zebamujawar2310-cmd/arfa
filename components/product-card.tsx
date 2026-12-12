"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Heart, Plus } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { discountPercent, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [colorIndex, setColorIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const color = product.colors[colorIndex] ?? product.colors[0];

  function quickAdd() {
    addToCart(product, color.name, product.sizes[0]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="group min-w-0">
      <div className="relative isolate aspect-[.82] overflow-hidden rounded-sm bg-[#eee9df]">
        <Link href={`/product/${product.slug}`} className="absolute inset-0" aria-label={`View ${product.name}`}>
          <img src={color.image} alt={`${product.name} in ${color.name}`} loading={index < 4 ? "eager" : "lazy"} className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.035] group-hover:opacity-0" />
          <img src={product.images[1] ?? product.images[0]} alt={`${product.name}, alternate view`} loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition duration-700 group-hover:scale-[1.035] group-hover:opacity-100" />
        </Link>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="bg-[#8f3d37] px-2.5 py-1.5 text-[9px] uppercase tracking-[.1em] text-white">Save {discountPercent(product)}%</span>
          {product.badge && <span className="bg-[#f8f4eb]/95 px-2.5 py-1.5 text-[9px] uppercase tracking-[.13em] text-[#755c32]">{product.badge}</span>}
          {product.isNew && <span className="bg-white/90 px-2.5 py-1.5 text-[9px] uppercase tracking-[.13em] text-[#363129]">Just arrived</span>}
        </div>
        <button type="button" onClick={() => toggleWishlist(product.id)} className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-[#373129] backdrop-blur transition hover:scale-105 hover:text-[#9b3f44]" aria-label={wishlist.includes(product.id) ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={wishlist.includes(product.id)}>
          <Heart size={16} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
        </button>
        <button type="button" onClick={quickAdd} className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[.12em] text-[#332e26] shadow-sm transition hover:bg-[#b18c48] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b18c48]">
          {added ? "Added" : "Quick add"} {added ? <Plus size={13} className="rotate-45" /> : <ArrowUpRight size={13} />}
        </button>
      </div>
      <div className="px-0.5 pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-[9px] uppercase tracking-[.17em] text-[#8b806e]">{product.category}</p><Link href={`/product/${product.slug}`} className="mt-1 block font-serif text-[17px] leading-snug text-[#28251f] hover:text-[#8f713b]">{product.name}</Link></div>
          <div className="pt-0.5 text-right"><span className="block text-[13px] font-medium">{formatPrice(product.price)}</span><span className="mt-0.5 block text-[10px] text-[#8f877b] line-through">{formatPrice(product.compareAtPrice)}</span></div>
        </div>
        <div className="mt-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Select ${product.name} finish`}>
            {product.colors.map((option, optionIndex) => <button key={option.name} type="button" onClick={() => setColorIndex(optionIndex)} aria-label={option.name} aria-pressed={colorIndex === optionIndex} title={option.name} className={`size-4 rounded-full border border-black/10 transition ${colorIndex === optionIndex ? "ring-1 ring-[#342e25] ring-offset-2" : "hover:scale-110"}`} style={{ backgroundColor: option.hex }} />)}
            <span className="ml-1 text-[9px] text-[#80786c]">{color.name}</span>
          </div>
          <Link href={`/product/${product.slug}`} aria-label={`See ${product.name}`} className="text-[#716854] transition hover:translate-x-1 hover:text-[#9b7c43]"><ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </article>
  );
}
