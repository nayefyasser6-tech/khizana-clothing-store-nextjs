"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/chrome";

const REVIEWS = [
  { en: "Finally a store that understands my taste: calm colours, excellent fabrics, and delivery arrived a day early.", ar: "أخيراً متجر يفهم ذوقي: ألوان هادئة، خامات ممتازة، والتوصيل وصل قبل الموعد بيوم.", name: "Sara M.", cityEn: "Istanbul", cityAr: "إسطنبول" },
  { en: "The leather jacket is even more beautiful in person, and the size guide saved me a return. A refined experience from the first click.", ar: "الجاكيت الجلد أجمل على الطبيعة، ودليل المقاسات وفّر عليّ الإرجاع. تجربة راقية من أول نقرة.", name: "Omar K.", cityEn: "Bursa", cityAr: "بورصة" },
  { en: "I ordered the poncho and the Garden bag — the packaging alone felt like a gift. I'm a regular now.", ar: "طلبت البونشو وحقيبة الحديقة، التغليف وحده كان هدية. صرت زبونة دائمة.", name: "Layan R.", cityEn: "Ankara", cityAr: "أنقرة" },
];

export default function Home() {
  const { t, lang, toast } = useStore();
  const [newsletter, setNewsletter] = useState("");
  const [reviewIdx, setReviewIdx] = useState(0);
  const arrow = lang === "ar" ? "←" : "→";
  const featured = [...PRODUCTS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 8);

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletter)) { toast(t("invalidEmail")); return; }
    setNewsletter("");
    toast(t("subscribed"));
  };

  return (
    <main>
      <section className="hero">
        <img src="/images/hero-rack.jpg" alt="Khizana collection in olive and beige" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">{t("heroEyebrow")}</p>
          <h1>{t("heroTitle1")}<br />{t("heroTitle2")}</h1>
          <p>{t("heroText")}</p>
          <div className="hero-cta">
            <Link className="btn btn-olive" href="/shop">{t("explore")}</Link>
            <Link className="btn btn-ghost" href="/sale">{t("shopSale")}</Link>
          </div>
          <div className="hero-stats">
            <span><strong>+12K</strong> {t("statCustomers")}</span>
            <span><strong>4.9/5</strong> {t("statRating")}</span>
            <span><strong>{t("days30")}</strong> {t("statReturns")}</span>
          </div>
        </div>
      </section>

      <section className="collections reveal">
        <div className="section-head">
          <div><p className="eyebrow dark">{t("collectionsEyebrow")}</p><h2>{t("collectionsTitle")}</h2></div>
          <Link className="text-link" href="/shop">{t("viewAll")} {arrow}</Link>
        </div>
        <div className="collection-grid five">
          {[
            { href: "/women", img: "/images/collection-rack.jpg", title: t("women"), sub: t("womenSub") },
            { href: "/men", img: "/images/olive-shirts.jpg", title: t("men"), sub: t("menSub") },
            { href: "/shoes", img: "/images/tan-sneaker.jpg", title: t("shoes"), sub: t("shoesSub") },
            { href: "/accessories", img: "/images/red-bag.jpg", title: t("accessories"), sub: t("accessoriesSub") },
            { href: "/suits", img: "/images/sweater-set.jpg", title: t("suits"), sub: t("suitsSub") },
          ].map((c) => (
            <Link key={c.href} className="collection-card" href={c.href}>
              <img src={c.img} alt={c.title} loading="lazy" />
              <span className="collection-label"><strong>{c.title}</strong><small>{c.sub}</small></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shop reveal">
        <div className="section-head">
          <div><p className="eyebrow dark">{t("featuredEyebrow")}</p><h2>{t("featuredTitle")}</h2></div>
          <Link className="text-link" href="/shop">{t("shopNow")} {arrow}</Link>
        </div>
        <div className="product-grid">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="story reveal">
        <img src="/images/store.jpg" alt="Inside the Khizana store" loading="lazy" />
        <div>
          <p className="eyebrow dark">{t("storyEyebrow")}</p>
          <h2>{t("storyTitle1")}<br />{t("storyTitle2")}</h2>
          <p>{t("storyText")}</p>
          <Link className="btn btn-olive" href="/about">{t("readStory")}</Link>
        </div>
      </section>

      <section className="features reveal">
        {[
          { icon: "🚚", title: t("featShipT"), text: t("featShipX"), href: "/shipping" },
          { icon: "↩️", title: t("featReturnT"), text: t("featReturnX"), href: "/returns" },
          { icon: "🧵", title: t("featFabricT"), text: t("featFabricX"), href: "/about" },
          { icon: "🛡️", title: t("featPayT"), text: t("featPayX"), href: "/privacy" },
        ].map((f) => (
          <Link key={f.href + f.title} className="feature" href={f.href}>
            <span>{f.icon}</span><strong>{f.title}</strong><p>{f.text}</p><small>{t("learnMore")} {arrow}</small>
          </Link>
        ))}
      </section>

      <section className="reviews reveal">
        <p className="eyebrow dark">{t("reviewsEyebrow")}</p>
        <h2>{t("reviewsTitle")}</h2>
        <blockquote>
          <span className="stars">★★★★★</span>
          <p>“{REVIEWS[reviewIdx][lang]}”</p>
          <cite>{REVIEWS[reviewIdx].name} — {lang === "ar" ? REVIEWS[reviewIdx].cityAr : REVIEWS[reviewIdx].cityEn}</cite>
        </blockquote>
        <div className="review-nav">
          <button aria-label="Previous review" onClick={() => setReviewIdx((reviewIdx + REVIEWS.length - 1) % REVIEWS.length)}>{lang === "ar" ? "→" : "←"}</button>
          {REVIEWS.map((_, i) => (
            <button key={i} aria-label={`Review ${i + 1}`} className={i === reviewIdx ? "dot on" : "dot"} onClick={() => setReviewIdx(i)} />
          ))}
          <button aria-label="Next review" onClick={() => setReviewIdx((reviewIdx + 1) % REVIEWS.length)}>{arrow}</button>
        </div>
      </section>

      <section className="newsletter reveal">
        <div>
          <h2>{t("newsletterTitle")}</h2>
          <p>{t("newsletterText")}</p>
        </div>
        <form onSubmit={subscribe}>
          <input type="email" value={newsletter} onChange={(e) => setNewsletter(e.target.value)} placeholder={t("emailPlaceholder")} aria-label={t("email")} />
          <button className="btn btn-beige" type="submit">{t("subscribe")}</button>
        </form>
      </section>
    </main>
  );
}
