"use client";

import Link from "next/link";
import { useState } from "react";
import { money, productById } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { PageHead } from "@/components/chrome";

export default function CheckoutPage() {
  const { t, lang, cart, clearCart, subtotal, shipping, tax, total, cartCount, toast, user } = useStore();
  const [step, setStep] = useState(1);
  const [order, setOrder] = useState<{ no: string; total: number; items: number } | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", address: "", notes: "", card: "", expiry: "", cvv: "", payName: "", method: "card" });
  const [error, setError] = useState("");
  const detailed = cart.map((i) => ({ ...i, product: productById(i.productId)! })).filter((i) => i.product);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const fail = (m: string) => { setError(m); toast(m); return false; };
  const validate = (): boolean => {
    if (step === 1) {
      if (form.name.trim().length < 3) return fail(t("errName"));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return fail(t("errEmail"));
      if (form.phone.replace(/\D/g, "").length < 9) return fail(t("errPhone"));
      if (!form.city.trim()) return fail(t("errCity"));
      if (form.address.trim().length < 8) return fail(t("errAddress"));
    }
    if (step === 2 && form.method === "card") {
      if (form.card.replace(/\D/g, "").length < 16) return fail(t("errCard"));
      if (!/^\d{2}\/\d{2}$/.test(form.expiry)) return fail(t("errExpiry"));
      if (form.cvv.length < 3) return fail(t("errCvv"));
      if (form.payName.trim().length < 3) return fail(t("errPayName"));
    }
    setError("");
    return true;
  };

  const placeOrder = () => {
    const no = `KHZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrder({ no, total, items: cartCount });
    clearCart();
    setStep(4);
    toast(t("orderConfirmed"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (order) {
    return (
      <main>
        <section className="page-narrow">
          <div className="success card-box">
            <div className="success-icon">✓</div>
            <h2>{t("orderConfirmed")}</h2>
            <p>{t("orderThanks")}</p>
            <div className="invoice">
              <span>{t("orderNumber")} <b dir="ltr">{order.no}</b></span>
              <span>{t("itemsCount")} <b>{order.items}</b></span>
              <span>{t("reviewPayment")} <b>{form.method === "card" ? t("card") : t("cashOnDelivery")}</b></span>
              <span className="grand">{t("amountPaid")} <b>{money(order.total)}</b></span>
            </div>
            <Link className="btn btn-olive" href="/shop">{t("continueShopping")}</Link>
          </div>
        </section>
      </main>
    );
  }

  if (detailed.length === 0) {
    return (
      <main>
        <PageHead eyebrow={t("shop")} title={t("checkoutTitle")} />
        <section className="page-narrow">
          <div className="empty-state">
            
            <h3>{t("bagEmpty")}</h3>
            <p>{t("bagEmptyText")}</p>
            <Link className="btn btn-olive" href="/shop">{t("browseNew")}</Link>
          </div>
        </section>
      </main>
    );
  }

  const steps = [t("stepDelivery"), t("stepPayment"), t("stepReview")];

  return (
    <main>
      <PageHead eyebrow={t("shop")} title={t("checkoutTitle")} />
      <section className="page-narrow">
        <p className="hint" style={{ marginBottom: "1rem" }}>
              {user ? t("signedInNote", { name: user.name }) : <>{t("guestNote")} <Link className="text-link" href="/login">{t("login")}</Link></>}
            </p>
            <ol className="steps">
          {steps.map((label, i) => (
            <li key={label} className={step === i + 1 ? "on" : step > i + 1 ? "done" : ""}>
              <i>{step > i + 1 ? "✓" : i + 1}</i>{label}
            </li>
          ))}
        </ol>

        <div className="cart-layout">
          <div className="card-box">
            {error && <p className="error-msg"><Icon name="alert" size={18} /> {error}</p>}

            {step === 1 && (
              <div className="form-grid">
                <label>{t("fullName")}<input value={form.name} onChange={set("name")} autoComplete="name" /></label>
                <label>{t("email")}<input type="email" value={form.email} onChange={set("email")} autoComplete="email" dir="ltr" /></label>
                <label>{t("phone")}<input value={form.phone} onChange={set("phone")} autoComplete="tel" dir="ltr" /></label>
                <label>{t("city")}<input value={form.city} onChange={set("city")} /></label>
                <label className="full">{t("address")}<input value={form.address} onChange={set("address")} autoComplete="street-address" /></label>
                <label className="full">{t("notes")}<input value={form.notes} onChange={set("notes")} /></label>
              </div>
            )}

            {step === 2 && (
              <>
                <div className="pay-methods">
                  <button className={form.method === "card" ? "on" : ""} onClick={() => setForm({ ...form, method: "card" })}>{t("card")}</button>
                  <button className={form.method === "cod" ? "on" : ""} onClick={() => setForm({ ...form, method: "cod" })}>{t("cashOnDelivery")}</button>
                </div>
                {form.method === "card" ? (
                  <>
                    <p className="hint">{t("demoCardHint")}</p>
                    <div className="form-grid" style={{ marginTop: "1rem" }}>
                      <label className="full">{t("cardNumber")}
                        <input value={form.card} dir="ltr" inputMode="numeric" placeholder="4242 4242 4242 4242"
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
                            setForm({ ...form, card: digits.replace(/(\d{4})(?=\d)/g, "$1 ") });
                          }} />
                      </label>
                      <label>{t("expiry")}
                        <input value={form.expiry} dir="ltr" placeholder="12/28"
                          onChange={(e) => {
                            const d = e.target.value.replace(/\D/g, "").slice(0, 4);
                            setForm({ ...form, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d });
                          }} />
                      </label>
                      <label>{t("cvv")}
                        <input value={form.cvv} dir="ltr" inputMode="numeric" maxLength={4}
                          onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "") })} />
                      </label>
                      <label className="full">{t("nameOnCard")}<input value={form.payName} onChange={set("payName")} /></label>
                    </div>
                  </>
                ) : (
                  <p className="hint">{t("cashOnDelivery")} — {money(total)}</p>
                )}
              </>
            )}

            {step === 3 && (
              <div className="review">
                <div className="review-box">
                  <strong>{t("reviewDelivery")}</strong>
                  <p>{form.name} · <span dir="ltr">{form.phone}</span><br />{form.city} — {form.address}{form.notes ? <><br />{form.notes}</> : null}</p>
                </div>
                <div className="review-box">
                  <strong>{t("reviewPayment")}</strong>
                  <p>{form.method === "card" ? `${t("card")} ···· ${form.card.replace(/\D/g, "").slice(-4)}` : t("cashOnDelivery")}</p>
                </div>
                <div className="review-items">
                  {detailed.map((i) => (
                    <span key={i.key}>
                      <span>{i.product.name[lang]} × {i.qty}</span>
                      <b>{money(i.product.price * i.qty)}</b>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="checkout-nav">
              {step > 1 && <button className="btn btn-outline" onClick={() => { setStep(step - 1); setError(""); }}>{t("back")}</button>}
              {step < 3
                ? <button className="btn btn-olive grow" onClick={() => validate() && setStep(step + 1)}>{t("continue")}</button>
                : <button className="btn btn-olive grow" onClick={placeOrder}>{t("placeOrder")} · {money(total)}</button>}
            </div>
          </div>

          <aside className="summary-card">
            <div className="totals" style={{ borderTop: "none", marginTop: 0, paddingTop: 0 }}>
              <span>{t("subtotal")} <b>{money(subtotal)}</b></span>
              <span>{t("shippingCost")} <b>{shipping === 0 ? t("free") : money(shipping)}</b></span>
              <span>{t("tax")} <b>{money(tax)}</b></span>
              <span className="grand">{t("total")} <b>{money(total)}</b></span>
            </div>
            <Link className="btn btn-outline wide" href="/cart">{t("bagTitle")} ({cartCount})</Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
