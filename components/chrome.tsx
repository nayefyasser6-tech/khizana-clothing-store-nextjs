"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { money, Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon } from "./icons";

export function Header() {
  const { t, lang, setLang, cartCount, favorites, user } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const [drawerQuery, setDrawerQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      if (y < 140) setHeaderHidden(false);
      else if (y > lastY + 6) setHeaderHidden(true);
      else if (y < lastY - 6) setHeaderHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setMenuOpen(false); setLangOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); setLangOpen(false); } };
    const onClick = (e: MouseEvent) => { if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const nav = [
    { href: "/", label: t("home") },
    { href: "/shop", label: t("shop") },
    { href: "/women", label: t("women") },
    { href: "/men", label: t("men") },
    { href: "/shoes", label: t("shoes") },
    { href: "/accessories", label: t("accessories") },
    { href: "/suits", label: t("suits") },
    { href: "/new-in", label: t("newIn") },
    { href: "/sale", label: t("sale") },
  ];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""} ${headerHidden && !menuOpen && !langOpen ? "header-hidden" : ""}`}>
        <button className="icon-btn menu-btn" aria-label={t("menu")} onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
        <Link href="/" className="logo" aria-label="Khizana">
          <span className="logo-mark">{lang === "ar" ? "خ" : "K"}</span>
          <span>{t("brand")}<small>KHIZANA</small></span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : ""}>{n.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-wrap" ref={langRef}>
            <button className="icon-btn globe-btn" onClick={() => setLangOpen(!langOpen)} aria-label="Language / اللغة" aria-haspopup="menu" aria-expanded={langOpen}><Icon name="globe" size={24} /></button>
            {langOpen && (
              <div className="lang-menu" role="menu">
                <button role="menuitem" className={lang === "en" ? "on" : ""} onClick={() => { setLang("en"); setLangOpen(false); }}>English {lang === "en" && "✓"}</button>
                <button role="menuitem" className={lang === "ar" ? "on" : ""} onClick={() => { setLang("ar"); setLangOpen(false); }}>العربية {lang === "ar" && "✓"}</button>
              </div>
            )}
          </div>
          <Link className="icon-btn" href="/wishlist" aria-label={t("wishlist")}><Icon name="heart" />{favorites.length > 0 && <em>{favorites.length}</em>}</Link>
          <Link className="icon-btn" href="/cart" aria-label={t("cart")}><Icon name="bag" />{cartCount > 0 && <em>{cartCount}</em>}</Link>
        </div>
      </header>

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}>
          <aside className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <Link href="/" className="logo drawer-logo" aria-label="Khizana" onClick={() => setMenuOpen(false)}>
                <span className="logo-mark">{lang === "ar" ? "خ" : "K"}</span>
                <span>{t("brand")}<small>KHIZANA</small></span>
              </Link>
              <button className="icon-btn" aria-label={t("close")} onClick={() => setMenuOpen(false)}><Icon name="close" /></button>
            </div>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="menu-link" onClick={() => setMenuOpen(false)}>{n.label}<span>{lang === "ar" ? "←" : "→"}</span></Link>
            ))}
            <Link href="/about" className="menu-link" onClick={() => setMenuOpen(false)}>{t("about")}<span>{lang === "ar" ? "←" : "→"}</span></Link>
            <Link href="/size-guide" className="menu-link" onClick={() => setMenuOpen(false)}>{t("sizeGuide")}<span>{lang === "ar" ? "←" : "→"}</span></Link>
            <Link href="/login" className="menu-link" onClick={() => setMenuOpen(false)}>{user ? t("account") : t("login")}<span>{lang === "ar" ? "←" : "→"}</span></Link>
            <Link href="/contact" className="menu-link" onClick={() => setMenuOpen(false)}>{t("contact")}<span>{lang === "ar" ? "←" : "→"}</span></Link>
            <Link href="/wishlist" className="menu-link" onClick={() => setMenuOpen(false)}>{t("wishlist")} ({favorites.length})<span>{lang === "ar" ? "←" : "→"}</span></Link>
            <Link href="/cart" className="menu-link" onClick={() => setMenuOpen(false)}>{t("cart")} ({cartCount})<span>{lang === "ar" ? "←" : "→"}</span></Link>
            <form className="drawer-search" onSubmit={(e) => { e.preventDefault(); sessionStorage.setItem("khizana-search", drawerQuery); setMenuOpen(false); router.push("/shop"); }}>
              <Icon name="search" size={19} />
              <input value={drawerQuery} onChange={(e) => setDrawerQuery(e.target.value)} placeholder={t("searchPlaceholder")} aria-label={t("search")} />
              <button type="submit" className="btn btn-olive small">{t("search")}</button>
            </form>
            <div className="drawer-lang">
              <button className={lang === "en" ? "on" : ""} onClick={() => { setLang("en"); setMenuOpen(false); }}>English</button>
              <button className={lang === "ar" ? "on" : ""} onClick={() => { setLang("ar"); setMenuOpen(false); }}>العربية</button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export function Footer() {
  const { t, lang } = useStore();
  const arrow = lang === "ar" ? "←" : "→";
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <Link href="/" className="logo footer-logo">
            <span className="logo-mark">{lang === "ar" ? "خ" : "K"}</span>
            <span>{t("brand")}<small>KHIZANA</small></span>
          </Link>
          <p>{t("footerText")}</p>
          <div className="socials">
            {["Instagram", "Facebook", "TikTok", "WhatsApp"].map((s) => (
              <Link key={s} href="/contact" aria-label={s}>{s[0]}</Link>
            ))}
          </div>
        </div>
        <div>
          <h3>{t("footerShop")}</h3>
          <Link href="/shop">{t("shop")}</Link>
          <Link href="/new-in">{t("newIn")}</Link>
          <Link href="/women">{t("women")}</Link>
          <Link href="/men">{t("men")}</Link>
          <Link href="/shoes">{t("shoes")}</Link>
          <Link href="/accessories">{t("accessories")}</Link>
          <Link href="/suits">{t("suits")}</Link>
          <Link href="/sale">{t("sale")}</Link>
        </div>
        <div>
          <h3>{t("footerHelp")}</h3>
          <Link href="/faq#track">{t("trackOrder")}</Link>
          <Link href="/shipping">{t("shipping")}</Link>
          <Link href="/returns">{t("returns")}</Link>
          <Link href="/size-guide">{t("sizeGuide")}</Link>
          <Link href="/faq">{t("faq")}</Link>
        </div>
        <div>
          <h3>{t("footerCompany")}</h3>
          <Link href="/about">{t("about")}</Link>
          <Link href="/contact">{t("contact")}</Link>
          <Link href="/login">{t("login")}</Link>
          <Link href="/privacy">{t("privacy")}</Link>
          <Link href="/terms">{t("terms")}</Link>
          <Link href="/cart">{t("cart")} {arrow}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{t("rights")}</span>
        <span className="credit">{t("credit")}</span>
      </div>
    </footer>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { t, lang, quickAdd, toggleFav, isFav } = useStore();
  const href = `/product/${p.id}`;
  return (
    <article className="product-card">
      <div className="product-media">
        <Link className="media-btn" href={href} aria-label={p.name[lang]}>
          <img src={`/images/${p.image}.jpg`} alt={p.name[lang]} loading="lazy" />
        </Link>
        {p.badge && <span className="badge">{p.badge[lang]}</span>}
        <button className={`fav-btn ${isFav(p.id) ? "on" : ""}`} aria-label={t("wishlist")} onClick={() => toggleFav(p)}>
          <Icon name="heart" size={20} filled={isFav(p.id)} />
        </button>
        <div className="quick-actions">
          <button onClick={() => quickAdd(p)}>{t("quickAdd")}</button>
          <Link href={href}>{t("quickView")}</Link>
        </div>
      </div>
      <div className="product-info">
        <span className="product-cat">{t(p.category)}</span>
        <Link className="product-name" href={href}>{p.name[lang]}</Link>
        <span className="rating"><Icon name="star" size={15} filled /> {p.rating.toFixed(1)} ({p.reviews})</span>
        <span className="swatches">
          {p.colors.map((c) => <i key={c.key} style={{ background: c.hex }} title={c[lang]} />)}
        </span>
        <div className="price-row">
          <strong>{money(p.price)}</strong>
          {p.oldPrice && <del>{money(p.oldPrice)}</del>}
          <span className={p.stock <= 8 ? "stock low" : "stock"}>
            {p.stock <= 8 ? t("onlyLeft", { n: p.stock }) : t("inStock")}
          </span>
        </div>
        <div className="card-actions">
          <button className="btn btn-olive small" onClick={() => quickAdd(p)}>{t("addToBag")}</button>
          <Link className="btn btn-outline small" href={href}>{t("details")}</Link>
        </div>
      </div>
    </article>
  );
}

export function PageHead({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <section className="page-head">
      {eyebrow && <p className="eyebrow dark">{eyebrow}</p>}
      <h1>{title}</h1>
      {text && <p className="page-head-text">{text}</p>}
    </section>
  );
}
