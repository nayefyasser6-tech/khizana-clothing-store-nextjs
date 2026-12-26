"use client";

import Link from "next/link";
import { FREE_SHIPPING, money, productById } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { PageHead } from "@/components/chrome";

export default function CartPage() {
  const { t, lang, cart, setQty, removeItem, subtotal, savings, shipping, tax, total, cartCount } = useStore();
  const detailed = cart.map((i) => ({ ...i, product: productById(i.productId)! })).filter((i) => i.product);

  return (
    <main>
      <PageHead eyebrow={t("shop")} title={`${t("bagTitle")} (${cartCount})`} />
      <section className="page-narrow">
        {detailed.length === 0 ? (
          <div className="empty-state">
            
            <h3>{t("bagEmpty")}</h3>
            <p>{t("bagEmptyText")}</p>
            <Link className="btn btn-olive" href="/shop">{t("browseNew")}</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {detailed.map((i) => {
                const color = i.product.colors.find((c) => c.key === i.colorKey) || i.product.colors[0];
                return (
                  <div key={i.key} className="cart-item">
                    <Link href={`/product/${i.product.id}`}>
                      <img src={`/images/${i.product.image}.jpg`} alt={i.product.name[lang]} />
                    </Link>
                    <div>
                      <Link href={`/product/${i.product.id}`}><strong>{i.product.name[lang]}</strong></Link>
                      <span>{t("size")}: {i.size === "One Size" ? t("oneSize") : i.size} · {t("color")}: {color[lang]}</span>
                      <div className="qty-row">
                        <button aria-label="−" onClick={() => setQty(i.key, i.qty - 1)}>−</button>
                        <b>{i.qty}</b>
                        <button aria-label="+" onClick={() => setQty(i.key, Math.min(i.qty + 1, i.product.stock))}>+</button>
                        <button className="remove" onClick={() => removeItem(i.key)}>{t("remove")}</button>
                      </div>
                    </div>
                    <b className="cart-price">{money(i.product.price * i.qty)}</b>
                  </div>
                );
              })}
            </div>
            <aside className="summary-card">
              <div className="free-ship">
                {subtotal >= FREE_SHIPPING
                  ? <p><Icon name="check" size={18} /> <strong>{t("freeShipWon")}</strong></p>
                  : <p>{t("freeShipAway", { amount: money(FREE_SHIPPING - subtotal) })}</p>}
                <div className="progress"><i style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} /></div>
              </div>
              <div className="totals" style={{ borderTop: "none", marginTop: 0, paddingTop: 0 }}>
                <span>{t("subtotal")} <b>{money(subtotal)}</b></span>
                {savings > 0 && <span className="save">{t("savings")} <b>−{money(savings)}</b></span>}
                <span>{t("shippingCost")} <b>{shipping === 0 ? t("free") : money(shipping)}</b></span>
                <span>{t("tax")} <b>{money(tax)}</b></span>
                <span className="grand">{t("total")} <b>{money(total)}</b></span>
              </div>
              <Link className="btn btn-olive wide" href="/checkout">{t("checkout")}</Link>
              <Link className="btn btn-outline wide" href="/shop">{t("continueShopping")}</Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
