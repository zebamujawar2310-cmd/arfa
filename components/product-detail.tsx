"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Heart, MapPin, PackageCheck, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { Button } from "@/components/ui/button";
import { discountPercent, products, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState("");
  const [imageIndex, setImageIndex] = useState(0);
  const [postalCode, setPostalCode] = useState("");
  const [postalError, setPostalError] = useState("");
  const [postalChecked, setPostalChecked] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const variant = product.colors.find((item) => item.name === color) ?? product.colors[0];
  const images = useMemo(() => [variant.image, ...product.images.filter((item) => item !== variant.image)], [product.images, variant.image]);
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).concat(products.filter((item) => item.category !== product.category && item.id !== product.id)).slice(0, 4);
  const saved = wishlist.includes(product.id);

  function changeImage(direction: number) {
    setImageIndex((current) => (current + direction + images.length) % images.length);
  }

  function add() {
    if (!size || !variant) return;
    addToCart(product, color, size);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  function checkDelivery(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(postalCode)) {
      setPostalError("Please enter a valid 6-digit PIN code.");
      setPostalChecked(false);
      return;
    }
    setPostalError("");
    setPostalChecked(true);
  }

  return <><SiteHeader /><main className="mx-auto max-w-[1420px] px-4 pb-20 pt-5 sm:px-7 lg:px-10">
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[9px] text-[#81796c]"><Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#97743d]"><ArrowLeft size={12}/> ARFA</Link><span>/</span><Link href={`/?category=${encodeURIComponent(product.category)}#shop`} className="hover:text-[#97743d]">{product.category}</Link><span>/</span><span className="text-[#453f35]">{product.name}</span></nav>
    <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_.82fr] lg:gap-[7.5%]">
      <section className="min-w-0">
        <div className="relative isolate aspect-[.94] overflow-hidden bg-[#eee9df] sm:aspect-[1.03] lg:aspect-[.92]">
          <img src={images[imageIndex]} alt={`${product.name}, ${color}, view ${imageIndex+1}`} className="absolute inset-0 size-full object-cover" fetchPriority="high" />
          {product.badge && <span className="absolute left-4 top-4 bg-[#fffefa]/90 px-3 py-2 text-[8px] tracking-[.15em] text-[#765d34]">{product.badge}</span>}
          <button type="button" aria-label="Previous product image" onClick={() => changeImage(-1)} className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#40392f]"><ChevronLeft size={17}/></button>
          <button type="button" aria-label="Next product image" onClick={() => changeImage(1)} className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#40392f]"><ChevronRight size={17}/></button>
          <span className="absolute bottom-3 right-3 bg-white/90 px-2.5 py-1.5 text-[9px] tracking-[.12em] text-[#40392f]">{String(imageIndex+1).padStart(2,"0")} / {String(images.length).padStart(2,"0")}</span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Product image views">{images.slice(0,4).map((src,index)=><button type="button" key={`${src}-${index}`} onClick={()=>setImageIndex(index)} aria-label={`Show product view ${index+1}`} aria-pressed={imageIndex===index} className={`relative aspect-[1.12] overflow-hidden border transition ${imageIndex===index?"border-[#92723d] opacity-100":"border-transparent opacity-70 hover:opacity-100"}`}><img src={src} alt="" className="size-full object-cover"/><span className="absolute bottom-1.5 right-1.5 bg-white/90 px-1.5 py-1 text-[8px]">0{index+1}</span></button>)}</div>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">{[[Sparkles,"Thoughtful details"],[PackageCheck,"Carefully packed"],[ShieldCheck,"Secure checkout preview"]].map(([Icon,label])=>{const IconComponent=Icon as typeof Sparkles;return <div key={label as string} className="flex items-center gap-2 border border-[#e9e4dc] px-3 py-3 text-[9px] text-[#6e6659]"><IconComponent size={15} className="shrink-0 text-[#aa8749]"/>{label as string}</div>;})}</div>
      </section>

      <section className="lg:sticky lg:top-[106px]">
        <span className="eyebrow">ARFA / {product.category.toUpperCase()}</span>
        <div className="mt-4 flex items-start justify-between gap-4"><div><h1 className="font-serif text-[clamp(37px,5vw,61px)] leading-[.96] tracking-[-.055em]">{product.name}</h1><p className="mt-3 text-[11px] text-[#81796c]">Designed for your everyday rituals.</p><div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f4f1e9] px-3 py-1.5 text-[9px] text-[#776849]">New collection · Reviews opening soon</div></div><button type="button" onClick={()=>toggleWishlist(product.id)} aria-label={saved?"Remove from wishlist":"Add to wishlist"} aria-pressed={saved} className="grid size-10 shrink-0 place-items-center rounded-full border border-[#e2dccc] transition hover:border-[#a58042] hover:text-[#9b3f44]"><Heart size={18} fill={saved?"currentColor":"none"}/></button></div>
        <div className="mt-6 flex items-baseline gap-3"><strong className="text-[21px] font-medium">{formatPrice(product.price)}</strong><span className="text-[12px] text-[#989084] line-through">{formatPrice(product.compareAtPrice)}</span><span className="rounded-sm bg-[#f4e9d6] px-2 py-1 text-[9px] uppercase tracking-[.1em] text-[#806336]">{discountPercent(product)}% off preview</span></div>
        <p className="mt-1.5 text-[8px] text-[#9a9286]">Preview pricing · verify final prices and promotions before launch.</p>
        <p className="mt-5 text-[12px] leading-6 text-[#6f685c]">{product.description}</p>

        <div className="mt-6 border-t border-[#e9e4dc] pt-5"><div className="mb-3 flex items-center justify-between text-[10px]"><span className="font-medium">Finish</span><span className="text-[#81796c]">{color}</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{product.colors.map((item)=><button type="button" key={item.name} onClick={()=>{setColor(item.name);setImageIndex(0);setAdded(false);}} aria-pressed={color===item.name} className={`group flex items-center gap-2.5 border p-2 text-left transition ${color===item.name?"border-[#9a7942] bg-[#fbf8f1]":"border-[#e7e2d8] hover:border-[#c5b28f]"}`}><span className="relative block size-[48px] shrink-0 overflow-hidden bg-[#eee9df]"><img src={item.image} alt="" className="size-full object-cover"/><i className="absolute bottom-1 right-1 size-2.5 rounded-full border border-white" style={{background:item.hex}}/></span><span className="text-[9px]">{item.name}</span></button>)}</div></div>

        <div className="mt-6 border-t border-[#e9e4dc] pt-5"><div className="mb-3 flex items-center justify-between text-[10px]"><span className="font-medium">Choose your size</span><button type="button" onClick={()=>document.getElementById("size-notes")?.scrollIntoView({behavior:"smooth",block:"center"})} className="inline-flex items-center gap-1.5 text-[#866b3e] underline underline-offset-4"><Ruler size={12}/> Size guide</button></div><div className="flex flex-wrap gap-2" role="group" aria-label="Choose a size">{product.sizes.map((option)=><button key={option} type="button" onClick={()=>{setSize(option);setAdded(false);}} aria-pressed={size===option} className={`min-h-10 min-w-14 border px-3 text-[10px] transition ${size===option?"border-[#29251f] bg-[#29251f] text-white":"border-[#ded8cd] hover:border-[#9f8049]"}`}>{option}</button>)}</div>{!size&&<p className="mt-2 text-[9px] text-[#91887b]">Choose a size to add this piece to your bag.</p>}</div>

        <Button onClick={add} disabled={!size} size="lg" className="mt-6 w-full rounded-sm">{added?<><Check size={16}/> Added to bag</>:<>Add to bag <ArrowUpRight size={16}/></>}</Button>
        <p className="mt-2 min-h-4 text-center text-[9px] text-[#75805f]" aria-live="polite">{added?`${product.name} · ${color} · ${size} added to your bag.`:""}</p>

        <section className="mt-4 overflow-hidden border border-[#e4ded3]"><h2 className="flex items-center gap-2 bg-[#29251f] px-4 py-3 text-[10px] tracking-[.04em] text-white"><ShieldCheck size={15} className="text-[#d6b97a]"/> ARFA shopping notes</h2><div className="divide-y divide-[#e9e4dc] px-4"><p className="flex gap-3 py-3 text-[9px] leading-5 text-[#6f685c]"><Truck size={15} className="mt-0.5 shrink-0 text-[#9e7d43]"/>Delivery estimate is confirmed after service details are configured.</p><p className="flex gap-3 py-3 text-[9px] leading-5 text-[#6f685c]"><PackageCheck size={15} className="mt-0.5 shrink-0 text-[#9e7d43]"/>Review exchange and care details before placing a real order.</p></div></section>

        <div className="mt-4 rounded-sm border border-[#e5dfd4] p-4"><div className="flex items-center gap-2"><MapPin size={15} className="text-[#96743d]"/><h2 className="text-[11px] font-medium">Delivery details</h2></div><p className="mt-1.5 text-[9px] text-[#80786b]">Enter your PIN code to preview the delivery-check step.</p><form onSubmit={checkDelivery} className="mt-3 flex h-10 border border-[#d9d2c5]"><label htmlFor="postal-code" className="sr-only">6-digit PIN code</label><input id="postal-code" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={postalCode} onChange={(event)=>{setPostalCode(event.target.value.replace(/\D/g, ""));setPostalChecked(false);setPostalError("");}} placeholder="6-digit PIN code" className="min-w-0 flex-1 bg-transparent px-3 text-[10px] outline-none"/><button className="border-l border-[#d9d2c5] px-4 text-[10px] font-medium text-[#8a6d3e]">Check</button></form>{postalError&&<p role="alert" className="mt-2 text-[9px] text-[#a34b3e]">{postalError}</p>}{postalChecked&&<p aria-live="polite" className="mt-2 text-[9px] leading-5 text-[#71805b]">PIN code accepted for the preview. Live delivery availability is not connected.</p>}</div>

        <div className="mt-5 divide-y divide-[#e5dfd4] border-y border-[#e5dfd4] text-[10px]"><details open><summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium">Product highlights <span className="text-[#987947]">+</span></summary><div className="grid grid-cols-2 gap-x-4 pb-4">{[["Category",product.category],["Material",product.material],["Collection","ARFA first edit"],["Availability","Preview catalogue"]].map(([label,value])=><div key={label} className="border-b border-[#eee9e1] py-2"><span className="block text-[8px] uppercase tracking-[.12em] text-[#928a7e]">{label}</span><b className="mt-1 block text-[9px] font-normal text-[#4e493f]">{value}</b></div>)}</div></details><details id="size-notes"><summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium">Size and fit notes <span className="text-[#987947]">+</span></summary><p className="pb-4 text-[9px] leading-5 text-[#7d7569]">Sizes shown are preview values. Add ARFA’s verified measurements and fit recommendations before launch.</p></details><details><summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium">Care and materials <span className="text-[#987947]">+</span></summary><p className="pb-4 text-[9px] leading-5 text-[#7d7569]">{product.material}. Confirm final material composition and care instructions with your supplier.</p></details><details><summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium">Questions and answers <span className="text-[#987947]">+</span></summary><p className="pb-4 text-[9px] leading-5 text-[#7d7569]">For product questions, email <a className="underline underline-offset-2" href="mailto:hello@arfa.example">hello@arfa.example</a>.</p></details></div>
      </section>
    </div>

    <section className="mt-20 border-t border-[#e7e1d7] pt-10"><div className="mb-7 flex items-end justify-between"><div><span className="eyebrow">A FEW MORE TO LOVE</span><h2 className="mt-3 font-serif text-[clamp(30px,4vw,47px)] tracking-[-.04em]">Similar pieces</h2></div><Link href="/#shop" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] text-[#766748]">Shop the edit <ArrowRight size={14}/></Link></div><div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-7">{related.map((item,index)=><ProductCard key={item.id} product={item} index={index}/>)}</div></section>
    <div className="mt-16 border-t border-[#e8e2d9] pt-5 text-[8px] leading-5 text-[#999084]">ARFA store preview. Product imagery, pricing, offers, delivery availability, product specifications and policy content must be checked and replaced with verified business information before taking real orders.</div>
  </main></>;
}
