"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { gallery, money, PRODUCTS, productById } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { ProductCard } from "@/components/chrome";

export default function ProductPage({ params }: { params: { id: string } }) {
  const { t, lang, addToCart, toggleFav, isFav, toast } = useStore();
  const router = useRouter();
  const product = productById(Number(params.id));
  const [imgIdx, setImgIdx] = useState(0);
  const [colorKey, setColorKey] = useState(product?.colors[0]?.key || "");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [tab, setTab] = useState<"desc" | "care" | "shipping">("desc");

  if (!product) {
    return (
      <main>
        <section className="page-narrow">
          <div className="empty-state">
            
            <h3>{t("productNotFound")}</h3>
            <p>{t("productNotFoundText")}</p>
            <Link className="btn btn-olive" href="/shop">{t("backToShop")}</Link>
          </div>
        </section>
      </main>
    );
  }

  const color = product.colors.find((c) => c.key === colorKey) || product.colors[0];
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const sizeLabel = (s: string) => (s === "One Size" ? t("oneSize") : s);

  const add = (goCart: boolean) => {
    if (!size) {
      setSizeError(true);
      toast(t("chooseSizeFirst"));
      document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addToCart(product, size, color.key, qty);
    if (goCart) router.push("/cart");
  };

  return (
    <main>
      <section className="product-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">{t("home")}</Link>
          <span>/</span>
          <Link href={`/${product.category}`}>{t(product.category)}</Link>
          <span>/</span>
          <span aria-current="page">{product.name[lang]}</span>
        </nav>

        <div className="detail-layout">
          <div className="detail-gallery">
            <img src={gallery(product.image)[imgIdx]} alt={product.name[lang]} />
            <div className="thumbs">
              {gallery(product.image).map((src, i) => (
                <button key={src} className={i === imgIdx ? "on" : ""} onClick={() => setImgIdx(i)} aria-label={`Image ${i + 1}`}>
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div className="detail-body">
            <span className="product-cat">{t(product.category)}{product.badge ? ` · ${product.badge[lang]}` : ""}</span>
            <h1 className="detail-title">{product.name[lang]}</h1>
            <span className="rating"><Icon name="star" size={15} filled /> {product.rating.toFixed(1)} · {product.reviews} {t("reviewsWord")}</span>
            <div className="price-row big">
              <strong>{money(product.price)}</strong>
              {product.oldPrice && (
                <>
                  <del>{money(product.oldPrice)}</del>
                  <span className="save-badge">−{Math.round((1 - product.price / product.oldPrice) * 100)}%</span>
                </>
              )}
            </div>
            <p className={product.stock <= 8 ? "stock low" : "stock"} style={{ marginInlineStart: 0 }}>
              {product.stock <= 8 ? t("hurry", { n: product.stock }) : t("readyToShip")}
            </p>

            <h4>{t("color")}: {color[lang]}</h4>
            <div className="option-row">
              {product.colors.map((c) => (
                <button key={c.key} className={`color-opt ${color.key === c.key ? "on" : ""}`} onClick={() => setColorKey(c.key)} aria-label={c[lang]}>
                  <i style={{ background: c.hex }} />{c[lang]}
                </button>
              ))}
            </div>

            <div className="size-head" id="size-picker">
              <h4>{t("size")}{size ? `: ${sizeLabel(size)}` : ""}</h4>
              <Link className="text-link" href="/size-guide"><Icon name="ruler" size={18} /> {t("sizeGuide")}</Link>
            </div>
            <div className={`option-row ${sizeError ? "shake" : ""}`}>
              {product.sizes.map((s) => (
                <button key={s} className={`size-opt ${size === s ? "on" : ""}`} onClick={() => { setSize(s); setSizeError(false); }}>
                  {sizeLabel(s)}
                </button>
              ))}
            </div>
            {sizeError && <p className="error-msg"><Icon name="alert" size={18} /> {t("sizeWarning")}</p>}

            <div className="detail-actions">
              <div className="qty-picker" aria-label={t("quantity")}>
                <button aria-label="−" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <b>{qty}</b>
                <button aria-label="+" onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
              </div>
              <button className="btn btn-olive grow" onClick={() => add(false)}>{t("addToBag")} · {money(product.price * qty)}</button>
              <button className={`icon-btn fav-big ${isFav(product.id) ? "on" : ""}`} aria-label={t("wishlist")} onClick={() => toggleFav(product)}>
                <Icon name="heart" size={22} filled={isFav(product.id)} />
              </button>
            </div>
            <button className="btn btn-outline wide" onClick={() => add(true)}>{t("checkout")}</button>

            <div className="detail-tabs">
              <button className={tab === "desc" ? "on" : ""} onClick={() => setTab("desc")}>{t("description")}</button>
              <button className={tab === "care" ? "on" : ""} onClick={() => setTab("care")}>{t("fabricCare")}</button>
              <button className={tab === "shipping" ? "on" : ""} onClick={() => setTab("shipping")}>{t("shippingReturns")}</button>
            </div>
            <div className="tab-body">
              {tab === "desc" && <p>{product.description[lang]}</p>}
              {tab === "care" && (
                <p><strong>{t("fabric")}:</strong> {product.fabric[lang]}<br /><strong>{t("care")}:</strong> {product.care[lang]}</p>
              )}
              {tab === "shipping" && <p>{t("shippingTabText")}</p>}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shop reveal">
          <div className="section-head">
            <div><p className="eyebrow dark">{t("shop")}</p><h2>{t("youMayLike")}</h2></div>
            <Link className="text-link" href={`/${product.category}`}>{t("viewAll")} {lang === "ar" ? "←" : "→"}</Link>
          </div>
          <div className="product-grid">
            {related.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      )}
    </main>
  );
}
