"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Heart, Instagram, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Trash2, UserRound, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { Button } from "@/components/ui/button";
import { categories, products, type JewelleryCategory } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

const campaign = "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=2200&q=90";
const looks = [
  { title: "The everyday heirloom", subtitle: "MANGALSUTRAS", image: "photo-1599643478518-a784e5dc4c8f", category: "Mangalsutras" },
  { title: "A little more golden", subtitle: "BANGLES", image: "photo-1611652022419-a9419f74343d", category: "Bangles" },
  { title: "For your own kind of sparkle", subtitle: "RINGS", image: "photo-1605100804763-247f67b3557e", category: "Rings" },
];

export function Storefront() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All pieces");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [savedOnly, setSavedOnly] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [subscribed, setSubscribed] = useState(false);
  const { cart, cartCount, setQuantity, wishlist } = useStore();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    if (category && categories.includes(category as (typeof categories)[number])) setActiveCategory(category as (typeof categories)[number]);
    if (params.get("saved") === "1") setSavedOnly(true);
  }, []);

  const filtered = useMemo(() => {
    const matches = products.filter((product) => {
      const categoryMatch = activeCategory === "All pieces" || product.category === activeCategory;
      const savedMatch = !savedOnly || wishlist.includes(product.id);
      const searchMatch = `${product.name} ${product.category} ${product.material}`.toLowerCase().includes(query.trim().toLowerCase());
      return categoryMatch && savedMatch && searchMatch;
    });
    if (sort === "price-low") matches.sort((a, b) => a.price - b.price);
    if (sort === "price-high") matches.sort((a, b) => b.price - a.price);
    return matches;
  }, [activeCategory, query, savedOnly, sort, wishlist]);

  const subtotal = cart.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId);
    return sum + (product?.price ?? 0) * line.quantity;
  }, 0);

  const announcements = ["A little gold for every kind of day", "Discover the ARFA festive edit", "Thoughtfully chosen. Made to feel like you."];

  function chooseCategory(category: (typeof categories)[number]) {
    setActiveCategory(category);
    setSavedOnly(false);
    setMenuOpen(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <>
    <div className="bg-[#211e1a] px-4 py-2 text-center text-[9px] tracking-[.16em] text-[#f3e7ca] sm:text-[10px]">
      <button type="button" aria-label="Show previous announcement" onClick={() => setAnnouncementIndex((announcementIndex + announcements.length - 1) % announcements.length)} className="mr-6 align-middle text-[#bf9c5b]">‹</button>
      <span className="inline-block min-w-[235px] align-middle">{announcements[announcementIndex]} <span className="text-[#c5a66b]">·</span> <a className="underline underline-offset-4" href="#shop">Explore</a></span>
      <button type="button" aria-label="Show next announcement" onClick={() => setAnnouncementIndex((announcementIndex + 1) % announcements.length)} className="ml-6 align-middle text-[#bf9c5b]">›</button>
    </div>

    <header className="sticky top-0 z-40 border-b border-[#e9e4dc] bg-[#fffefa]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1480px] items-center justify-between gap-5 px-4 sm:px-7 lg:h-[86px] lg:px-10">
        <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="grid size-10 place-items-center text-[#373127] lg:hidden">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <Link href="/" className="group shrink-0 text-center" aria-label="ARFA home"><span className="block font-serif text-[31px] leading-[.88] tracking-[.16em] text-[#b18b48] transition group-hover:text-[#8f6b30] sm:text-[36px]">ARFA</span><span className="mt-1 block text-[8px] tracking-[.28em] text-[#625b50]">JEWELS</span></Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {["Mangalsutras", "Bangles", "Rings", "Earrings", "Necklaces", "Chains"].map((category) => <button key={category} onClick={() => chooseCategory(category as JewelleryCategory)} className="whitespace-nowrap py-2 text-[10px] font-medium text-[#3f3a32] transition hover:text-[#a7803d]">{category}</button>)}
          <a href="#story" className="whitespace-nowrap py-2 text-[10px] font-medium text-[#3f3a32] transition hover:text-[#a7803d]">Our story</a>
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <button type="button" onClick={() => { setSearchOpen((open) => !open); setTimeout(() => document.getElementById("site-search")?.focus(), 0); }} aria-label="Search jewellery" className="grid size-10 place-items-center rounded-full text-[#373127] transition hover:bg-[#f4efe6]"><Search size={18} strokeWidth={1.6} /></button>
          <button type="button" onClick={() => { setSavedOnly((current) => !current); setActiveCategory("All pieces"); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }} aria-label="Show saved pieces" aria-pressed={savedOnly} className="relative grid size-10 place-items-center rounded-full text-[#373127] transition hover:bg-[#f4efe6]"><Heart size={18} strokeWidth={1.6} fill={savedOnly ? "currentColor" : "none"} />{wishlist.length > 0 && <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-[#ad8746] text-[8px] text-white">{wishlist.length}</span>}</button>
          <a href="#account" aria-label="Account" className="hidden size-10 place-items-center rounded-full text-[#373127] transition hover:bg-[#f4efe6] sm:grid"><UserRound size={18} strokeWidth={1.6} /></a>
          <button type="button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`} className="relative grid size-10 place-items-center rounded-full text-[#373127] transition hover:bg-[#f4efe6]"><ShoppingBag size={18} strokeWidth={1.6} />{cartCount > 0 && <span className="absolute right-0 top-0 grid size-[17px] place-items-center rounded-full bg-[#211e1a] text-[9px] text-white">{cartCount}</span>}</button>
        </div>
      </div>

      <AnimatePresence>{searchOpen && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="border-t border-[#eee9e1] bg-[#fffefa] px-4 py-4"><div className="mx-auto flex max-w-[760px] items-center gap-3 border-b border-[#cfc6b7] pb-2"><Search size={17} className="text-[#8d7957]" /><input id="site-search" value={query} onChange={(event) => { setQuery(event.target.value); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }} placeholder="Search mangalsutras, bangles, rings…" className="w-full bg-transparent text-sm outline-none placeholder:text-[#9c9589]" /><button type="button" onClick={() => { setSearchOpen(false); setQuery(""); }} aria-label="Close search"><X size={18} /></button></div></motion.div>}</AnimatePresence>

      <AnimatePresence>{menuOpen && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-[#eee9e1] bg-[#fffefa] px-5 py-2 lg:hidden" aria-label="Mobile navigation">{[...categories].map((category) => <button key={category} onClick={() => chooseCategory(category)} className="flex w-full items-center justify-between border-b border-[#eee9e1] py-3.5 text-left text-sm">{category}<ArrowUpRight size={15} className="text-[#ab874c]" /></button>)}<a href="#story" onClick={() => setMenuOpen(false)} className="block py-3.5 text-sm">The ARFA story</a></motion.nav>}</AnimatePresence>
    </header>

    <main>
      <section className="relative isolate min-h-[560px] overflow-hidden bg-[#2a1114] sm:min-h-[620px] lg:min-h-[690px]">
        <img src={campaign} alt="Gold jewellery arranged on deep burgundy silk" className="absolute inset-0 -z-20 size-full object-cover object-center" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(34,8,13,.93)_0%,rgba(54,10,19,.72)_48%,rgba(25,7,11,.14)_100%),linear-gradient(0deg,rgba(60,10,20,.28),transparent)]" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: [.22, 1, .36, 1] }} className="mx-auto flex min-h-[560px] max-w-[1480px] items-center px-6 py-16 sm:min-h-[620px] sm:px-10 lg:min-h-[690px] lg:px-16">
          <div className="max-w-[590px] text-white">
            <p className="mb-6 flex items-center gap-3 text-[9px] tracking-[.27em] text-[#e7d4a5] sm:text-[10px]"><span className="h-px w-9 bg-[#c7a564]" /> ARFA · THE FESTIVE EDIT</p>
            <p className="font-serif text-[clamp(22px,3.1vw,38px)] italic leading-none text-[#e5cd91]">A little gold, a lot of meaning.</p>
            <h1 className="mt-5 max-w-[570px] font-serif text-[clamp(55px,8vw,112px)] font-normal leading-[.9] tracking-[-.055em]">Made for<br /><em className="text-[#e6ca83]">your moments.</em></h1>
            <p className="mt-7 max-w-[360px] text-[13px] leading-7 text-white/75 sm:text-[14px]">Jewellery that feels like you—thoughtful forms, warm finishes, and details worth keeping close.</p>
            <div className="mt-9 flex flex-wrap items-center gap-4"><Button asChild variant="gold" size="lg"><a href="#shop">Explore the collection <ArrowUpRight size={15} /></a></Button><a href="#story" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.15em] text-white/80 transition hover:text-[#f3d68e]">Discover ARFA <ArrowRight size={14} /></a></div>
            <p className="mt-14 text-[8px] tracking-[.22em] text-white/50">FORM / FEELING / FOREVER IN THE MAKING</p>
          </div>
        </motion.div>
        <a href="#collections" aria-label="Scroll to collections" className="absolute bottom-[-18px] left-1/2 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-[#c4a05d] text-[#2b251c] shadow-lg transition hover:translate-y-1"><ChevronDown size={19} /></a>
        <div className="absolute bottom-6 right-7 hidden items-center gap-2 text-[8px] tracking-[.18em] text-white/70 sm:flex"><span className="h-px w-8 bg-white/55" /> 01 / 03</div>
      </section>

      <section id="collections" className="mx-auto max-w-[1480px] px-4 pb-16 pt-24 sm:px-7 sm:pt-28 lg:px-10 lg:pb-24">
        <div className="mb-9 flex items-end justify-between gap-6 sm:mb-12"><div><span className="eyebrow">A SMALL WORLD OF ARFA</span><h2 className="mt-3 font-serif text-[clamp(32px,5vw,55px)] leading-none tracking-[-.04em]">Find the feeling.</h2></div><a href="#shop" className="hidden items-center gap-2 pb-1 text-[10px] uppercase tracking-[.16em] text-[#75684f] sm:flex">Shop all pieces <ArrowRight size={14} /></a></div>
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
          {looks.map((look, index) => <motion.button key={look.title} type="button" onClick={() => chooseCategory(look.category as JewelleryCategory)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: index * .08 }} className={`group relative isolate aspect-[1.08] overflow-hidden text-left text-white sm:aspect-[.83] ${index === 1 ? "sm:translate-y-8" : ""}`}>
            <img src={`${imageUrl(look.image, 1050)}`} alt={`${look.category} collection`} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition duration-700 group-hover:scale-[1.04]" /><span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/65 via-black/5 to-black/5" />
            <span className="absolute left-5 top-5 text-[8px] tracking-[.18em] text-white/75">0{index + 1} / {look.subtitle}</span><span className="absolute bottom-5 left-5 right-5 flex items-end justify-between"><span><b className="block font-serif text-[clamp(19px,2.6vw,29px)] font-normal">{look.title}</b><small className="mt-1 block text-[9px] uppercase tracking-[.15em] text-white/70">Shop {look.category}</small></span><span className="grid size-9 place-items-center rounded-full border border-white/55 transition group-hover:border-[#d3b572] group-hover:bg-[#d3b572] group-hover:text-[#2a241b]"><ArrowUpRight size={16} /></span></span>
          </motion.button>)}
        </div>
      </section>

      <section id="shop" className="scroll-mt-24 bg-[#f6f4ef] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-7 lg:px-10">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"><div><span className="eyebrow">THE ARFA COLLECTION</span><h2 className="mt-3 font-serif text-[clamp(34px,5vw,57px)] leading-none tracking-[-.045em]">Pieces to keep close.</h2><p className="mt-3 max-w-lg text-[12px] leading-6 text-[#7e776c]">Little details, lasting feeling. Find a piece for your everyday, and for the days you’ll remember.</p></div><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter jewellery category">{categories.map((category) => <button key={category} type="button" onClick={() => { setActiveCategory(category); setSavedOnly(false); }} aria-pressed={activeCategory === category} className={`shrink-0 rounded-full border px-3.5 py-2 text-[9px] transition ${activeCategory === category ? "border-[#29251f] bg-[#29251f] text-white" : "border-[#ded8cd] text-[#5f594e] hover:border-[#aa874c]"}`}>{category}</button>)}</div>
            <label className="flex h-9 items-center gap-2 border-b border-[#d0c8ba] text-[#807766]"><Search size={14} /><input aria-label="Search jewellery" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces" className="w-32 bg-transparent text-[10px] outline-none placeholder:text-[#9c958a]" /></label>
            <select aria-label="Sort jewellery" value={sort} onChange={(event) => setSort(event.target.value)} className="h-9 border-b border-[#d0c8ba] bg-transparent text-[10px] text-[#4a453c] outline-none"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select>
          </div></div>
          {savedOnly && <div className="mt-6 flex items-center justify-between border-y border-[#ddd7cb] py-3 text-xs text-[#876b3b]"><span className="flex items-center gap-2"><Heart size={14} fill="currentColor" /> Your saved pieces · {wishlist.length}</span><button type="button" onClick={() => setSavedOnly(false)} className="underline underline-offset-4">Show everything</button></div>}
          {filtered.length ? <div className="mt-9 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="mt-10 border border-dashed border-[#d5cebf] py-16 text-center"><Sparkles className="mx-auto text-[#b18c48]" size={24} /><p className="mt-4 font-serif text-xl">Nothing here just yet.</p><button type="button" onClick={() => { setActiveCategory("All pieces"); setSavedOnly(false); setQuery(""); }} className="mt-3 text-xs text-[#857047] underline underline-offset-4">Explore all pieces</button></div>}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#281719] px-5 py-16 text-center text-white sm:py-24"><img src={imageUrl("photo-1611591437281-460bfbe1220a", 1900)} alt="Gold jewellery detail" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover opacity-25" /><span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#281719] via-[#281719]/90 to-[#281719]/65" /><span className="eyebrow text-[#d1b77c]">THE ARFA POINT OF VIEW</span><h2 className="mx-auto mt-5 max-w-[720px] font-serif text-[clamp(38px,6vw,72px)] leading-[.98] tracking-[-.04em]">Not saved for later.<br /><em className="font-normal text-[#dfc584]">Made for right now.</em></h2><p className="mx-auto mt-5 max-w-md text-[12px] leading-6 text-white/70">Jewellery has a way of holding a moment. Choose the one that feels like yours.</p><Button asChild variant="outline" className="mt-8 border-white/40 text-white hover:bg-white hover:text-[#29221a]"><a href="#shop">Find your ARFA piece <ArrowUpRight size={14} /></a></Button></section>

      <section id="story" className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_.9fr] lg:gap-20 lg:px-12"><div className="relative"><img src={imageUrl("photo-1602173574767-37ac01994b2a", 1100)} alt="A close view of considered jewellery details" loading="lazy" className="aspect-[.96] w-full object-cover" /><span className="absolute bottom-4 left-4 bg-[#fffefa]/90 px-4 py-3 text-[8px] tracking-[.19em] text-[#635944]">ARFA / FIELD NOTE 01</span></div><div><span className="eyebrow">A NOTE FROM ARFA</span><h2 className="mt-4 font-serif text-[clamp(40px,6vw,68px)] leading-[.95] tracking-[-.05em]">The beauty of<br /><em className="font-normal text-[#a5874e]">being yourself.</em></h2><p className="mt-6 text-[13px] leading-7 text-[#70695d]">ARFA is jewellery for the many versions of you. The one who moves through a full day, the one who marks a beginning, and the one who simply wants a little light.</p><p className="mt-4 text-[13px] leading-7 text-[#70695d]">We believe getting dressed should feel like coming home to yourself. Our first edit is an invitation to find a piece that feels personal, easy, and entirely your own.</p><a href="#shop" className="mt-7 inline-flex items-center gap-2 border-b border-[#a98b52] pb-2 text-[10px] uppercase tracking-[.16em] text-[#5b4b30]">Explore the first edit <ArrowRight size={14} /></a></div></section>

      <section className="border-y border-[#e8e2d8] bg-[#fbfaf7] px-5 py-9 sm:px-10"><div className="mx-auto grid max-w-[1280px] gap-6 sm:grid-cols-3 sm:gap-0"><div className="flex items-center gap-3 sm:justify-center sm:border-r sm:border-[#e4ded2]"><Sparkles size={19} className="text-[#a78446]" /><span><b className="block text-[11px] font-medium">Considered details</b><small className="mt-1 block text-[9px] text-[#80796d]">Everyday pieces, thoughtfully chosen</small></span></div><div className="flex items-center gap-3 sm:justify-center sm:border-r sm:border-[#e4ded2]"><Heart size={19} className="text-[#a78446]" /><span><b className="block text-[11px] font-medium">A personal touch</b><small className="mt-1 block text-[9px] text-[#80796d]">Find a piece that feels like yours</small></span></div><div className="flex items-center gap-3 sm:justify-center"><ShoppingBag size={19} className="text-[#a78446]" /><span><b className="block text-[11px] font-medium">Here when you need us</b><small className="mt-1 block text-[9px] text-[#80796d]">Get in touch with ARFA support</small></span></div></div></section>
    </main>

    <footer className="bg-[#211e1a] px-5 pb-5 pt-12 text-[#f2eee7] sm:px-9 sm:pt-16">
      <div className="mx-auto grid max-w-[1480px] gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-16"><div><Link href="/" className="font-serif text-[32px] tracking-[.18em] text-[#cfb16f]">ARFA</Link><p className="mt-4 max-w-[270px] text-[11px] leading-6 text-white/60">Jewellery for the many versions of you. Thoughtful forms, warm finishes, and moments made to keep close.</p><a href="https://instagram.com" aria-label="ARFA on Instagram" className="mt-5 inline-flex size-9 items-center justify-center rounded-full border border-white/20 transition hover:border-[#cfb16f] hover:text-[#cfb16f]"><Instagram size={15} /></a></div><div><h3 className="eyebrow text-[#cfb16f]">EXPLORE</h3><div className="mt-4 grid gap-3 text-[10px] text-white/70">{categories.slice(1).map((category) => <button key={category} onClick={() => chooseCategory(category)} className="w-fit transition hover:text-white">{category}</button>)}</div></div><div><h3 className="eyebrow text-[#cfb16f]">HELP & INFORMATION</h3><div className="mt-4 grid gap-3 text-[10px] text-white/70"><a href="mailto:hello@arfa.example">Contact ARFA</a><a href="#policies">Shipping & delivery</a><a href="#policies">Returns & exchange</a><a href="#policies">Privacy policy</a></div></div><div id="account"><h3 className="eyebrow text-[#cfb16f]">A NOTE FROM ARFA</h3><p className="mt-4 text-[10px] leading-6 text-white/65">Join our circle for new edits, small stories, and the occasional note from us.</p><form className="mt-4 flex border-b border-white/40" onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }}><label className="sr-only" htmlFor="newsletter">Email address</label><input id="newsletter" type="email" required placeholder="Your email address" disabled={subscribed} className="min-w-0 flex-1 bg-transparent py-2 text-[10px] outline-none placeholder:text-white/45" /><button type="submit" className="px-2 text-[#cfb16f]" aria-label="Subscribe to ARFA notes" disabled={subscribed}><ArrowRight size={15} /></button></form>{subscribed && <p className="mt-2 text-[9px] text-[#d9c58e]" role="status">Thanks for your interest. Newsletter signup will be connected soon.</p>}</div></div>
      <div id="policies" className="mx-auto flex max-w-[1480px] flex-col justify-between gap-2 pt-5 text-[8px] text-white/45 sm:flex-row"><span>© {new Date().getFullYear()} ARFA JEWELS · DESIGN PREVIEW</span><span>Product details, pricing and policy content are sample placeholders.</span></div>
    </footer>

    <AnimatePresence>{cartOpen && <motion.div className="fixed inset-0 z-50 flex justify-end bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><motion.aside initial={{ x: 40, opacity: .7 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: .7 }} transition={{ duration: .25 }} className="flex h-full w-full max-w-[440px] flex-col bg-[#fffefa] p-5 sm:p-7" role="dialog" aria-modal="true" aria-label="Your shopping bag"><div className="flex items-start justify-between border-b border-[#e7e1d7] pb-5"><div><span className="eyebrow">ARFA / YOUR SELECTION</span><h2 className="mt-2 font-serif text-3xl">Your bag <span className="font-sans text-base text-[#8a8378]">({cartCount})</span></h2></div><button type="button" onClick={() => setCartOpen(false)} className="grid size-9 place-items-center rounded-full border border-[#e6e0d6]" aria-label="Close bag"><X size={17} /></button></div>
        {cart.length ? <><div className="flex-1 overflow-auto">{cart.map((line) => { const product = products.find((item) => item.id === line.productId); if (!product) return null; const photo = product.colors.find((item) => item.name === line.color)?.image ?? product.images[0]; return <article key={`${line.productId}-${line.color}-${line.size}`} className="grid grid-cols-[76px_1fr_auto] gap-3 border-b border-[#ebe5db] py-4"><img src={photo} alt={product.name} className="size-[76px] object-cover" /><div><Link href={`/product/${product.slug}`} onClick={() => setCartOpen(false)} className="font-serif text-[16px]">{product.name}</Link><p className="mt-1 text-[9px] text-[#81786a]">{line.color} · {line.size}</p><div className="mt-3 inline-flex h-7 items-center border border-[#ded7ca]"><button type="button" onClick={() => setQuantity(line.productId, line.color, line.size, line.quantity - 1)} className="grid size-7 place-items-center" aria-label={`Remove one ${product.name}`}><Minus size={11} /></button><span className="w-6 text-center text-[10px]">{line.quantity}</span><button type="button" onClick={() => setQuantity(line.productId, line.color, line.size, line.quantity + 1)} className="grid size-7 place-items-center" aria-label={`Add one ${product.name}`}><Plus size={11} /></button></div></div><div className="text-right"><b className="text-[11px]">{formatPrice(product.price * line.quantity)}</b><button type="button" onClick={() => setQuantity(line.productId, line.color, line.size, 0)} className="mt-3 block text-[#8d8375] hover:text-[#9b3f44]" aria-label={`Remove ${product.name}`}><Trash2 size={14} /></button></div></article>; })}</div><div className="border-t border-[#e7e1d7] pt-4"><div className="flex justify-between text-sm"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><p className="mt-2 text-[9px] leading-5 text-[#877f73]">Shipping and taxes are calculated at checkout. Preview orders do not collect payment.</p><Button asChild className="mt-4 w-full"><Link href="/checkout" onClick={() => setCartOpen(false)}>Continue to checkout <ArrowUpRight size={15} /></Link></Button></div></> : <div className="flex flex-1 flex-col items-center justify-center text-center"><ShoppingBag size={27} className="text-[#ad874a]" /><h3 className="mt-4 font-serif text-2xl">A little room for something lovely.</h3><p className="mt-2 max-w-[250px] text-[11px] leading-5 text-[#80786d]">Your bag is ready whenever a piece feels like yours.</p><Button variant="outline" className="mt-5" onClick={() => setCartOpen(false)}>Continue exploring</Button></div>}</motion.aside></motion.div>}</AnimatePresence>
  </>;
}

function imageUrl(id: string, width: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;
}
