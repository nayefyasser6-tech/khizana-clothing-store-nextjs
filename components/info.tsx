"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Lang } from "@/lib/data";
import { useStore } from "@/lib/store";
import { PageHead } from "./chrome";

type Block = { h?: Record<Lang, string>; p: Record<Lang, string>[] };

const CONTENT: Record<string, Block[]> = {
  shipping: [
    { p: [
      { en: "Shipping is free on orders over $150.00, with a flat $12.00 fee below that.", ar: "الشحن مجاني للطلبات فوق $150.00، وبرسم ثابت $12.00 لما دون ذلك." },
      { en: "Delivery takes 2–5 business days within the city and 5–8 days elsewhere. Your order status is shared as soon as it is confirmed.", ar: "التوصيل خلال 2–5 أيام عمل داخل المدينة، و5–8 أيام لبقية المناطق، وتُرسل حالة الطلب فور تأكيده." },
    ] },
  ],
  returns: [
    { p: [
      { en: "You may return or exchange within 30 days of delivery, as long as the piece is in its original condition with tags attached.", ar: "يمكنك الإرجاع أو الاستبدال خلال 30 يوماً من الاستلام، بشرط بقاء القطعة بحالتها الأصلية مع البطاقات." },
      { en: "Refunds go back to the original payment method within 5–7 business days after inspection.", ar: "تُعاد قيمة القطع إلى وسيلة الدفع الأصلية خلال 5–7 أيام عمل بعد فحصها." },
    ] },
  ],
  privacy: [
    { h: { en: "What we store", ar: "ما الذي نخزّنه" }, p: [
      { en: "Your bag and wishlist are stored only in your browser (localStorage) so they survive page refreshes. Your language choice lasts for this visit only; the store always opens in English.", ar: "تُحفظ حقيبتك ومفضلتك في متصفحك فقط (localStorage) حتى لا تضيع عند تحديث الصفحة. أما اختيار اللغة فيبقى لهذه الزيارة فقط، ويفتح المتجر دائماً بالإنجليزية." },
      { en: "Checkout details you type are used only to display your order confirmation on screen and are never sent to a server.", ar: "بيانات إتمام الشراء التي تكتبها تُستخدم فقط لعرض تأكيد طلبك على الشاشة ولا تُرسل إلى أي خادم." },
    ] },
    { h: { en: "Your choices", ar: "خياراتك" }, p: [
      { en: "You can clear your bag, wishlist and saved login at any time from your browser settings, and log out from the Login page.", ar: "يمكنك مسح حقيبتك ومفضلتك ودخولك المحفوظ في أي وقت من إعدادات متصفحك، وتسجيل الخروج من صفحة الدخول." },
      { en: "We never sell personal data, and this showcase store sets no advertising trackers.", ar: "لا نبيع البيانات الشخصية أبداً، ولا يستخدم هذا المتجر أي متعقبات إعلانية." },
    ] },
  ],
  terms: [
    { h: { en: "Orders and prices", ar: "الطلبات والأسعار" }, p: [
      { en: "Prices are shown in US dollars and include the 8% tax calculated at checkout. Shipping is free over $150.00.", ar: "الأسعار معروضة بالدولار الأمريكي وتشمل ضريبة 8% تُحسب عند إتمام الشراء، والشحن مجاني فوق $150.00." },
      { en: "Stock is limited on selected pieces; an item in your bag is reserved only once the order is confirmed.", ar: "المخزون محدود في قطع مختارة، ولا تُحجز القطعة في حقيبتك إلا بعد تأكيد الطلب." },
    ] },
    { h: { en: "Using this site", ar: "استخدام الموقع" }, p: [
      { en: "Product images and descriptions are illustrative. Demo checkout takes no real payment and creates no real shipment.", ar: "صور المنتجات وأوصافها توضيحية. الدفع التجريبي لا يأخذ أي مبلغ حقيقي ولا ينشئ شحنة حقيقية." },
      { en: "By placing a demo order you agree to the shipping and returns terms shown on their pages.", ar: "بتأكيد طلب تجريبي فأنت توافق على شروط الشحن والإرجاع الموضحة في صفحتيهما." },
    ] },
  ],
};

export function InfoPage({ kind, titleKey }: { kind: keyof typeof CONTENT; titleKey: "shippingTitle" | "returnsTitle" | "privacyTitle" | "termsTitle" }) {
  const { t, lang } = useStore();
  return (
    <main>
      <PageHead eyebrow={t("footerHelp")} title={t(titleKey)} />
      <section className="page-narrow">
        <div className="card-box prose">
          {CONTENT[kind].map((b, i) => (
            <div key={i}>
              {b.h && <h3>{b.h[lang]}</h3>}
              {b.p.map((p, j) => <p key={j}>{p[lang]}</p>)}
            </div>
          ))}
          <Link className="btn btn-olive" href="/shop">{t("continueShopping")}</Link>
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  const { t, lang } = useStore();
  const values = [
    { en: ["Natural fabrics", "Cotton, linen and wool chosen to breathe and last."], ar: ["خامات طبيعية", "قطن وكتان وصوف مختارة لتتنفس وتدوم."] },
    { en: ["Earthy palette", "Olive and beige tones that pair with everything you own."], ar: ["ألوان الأرض", "درجات زيتية وبيج تنسجم مع كل ما في خزانتك."] },
    { en: ["Made to keep", "Pieces designed to be repaired and worn for seasons."], ar: ["صُنعت لتبقى", "قطع مصممة لتُصلَح وتُلبس مواسم طويلة."] },
    { en: ["Honest pricing", "Clear prices, free shipping over $150 and easy returns."], ar: ["أسعار صادقة", "أسعار واضحة وشحن مجاني فوق $150 وإرجاع سهل."] },
  ];
  return (
    <main>
      <PageHead eyebrow={t("storyEyebrow")} title={t("aboutTitle")} />
      <section className="story reveal" style={{ paddingTop: 0 }}>
        <img src="/images/shirts-rack.jpg" alt="Khizana shirts rack" loading="lazy" />
        <div>
          <h2>{t("storyTitle1")}<br />{t("storyTitle2")}</h2>
          <p>{t("storyText")}</p>
          <p>{lang === "ar"
            ? "اليوم تصل قطعنا إلى آلاف العملاء الذين يشاركوننا الذوق نفسه: أناقة هادئة، خامة صادقة، وسعر عادل."
            : "Today our pieces reach thousands of customers who share the same taste: quiet elegance, honest fabric, and a fair price."}</p>
          <Link className="btn btn-olive" href="/shop">{t("explore")}</Link>
        </div>
      </section>
      <section className="features reveal" style={{ paddingTop: 0 }}>
        {values.map((v) => (
          <div key={v.en[0]} className="feature static">
            
            <strong>{v[lang][0]}</strong>
            <p>{v[lang][1]}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

export function ContactPage() {
  const { t, toast } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 3) { toast(t("errName")); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { toast(t("errEmail")); return; }
    if (form.message.trim().length < 10) { toast(t("errMessage")); return; }
    setForm({ name: "", email: "", message: "" });
    toast(t("messageSent"));
  };
  return (
    <main>
      <PageHead eyebrow={t("footerCompany")} title={t("contactTitle")} text={t("contactText")} />
      <section className="page-narrow">
        <div className="cart-layout">
          <form className="card-box form-grid" onSubmit={submit}>
            <label>{t("yourName")}<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label>{t("email")}<input type="email" dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="full">{t("yourMessage")}
              <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <button className="btn btn-olive full" type="submit">{t("send")}</button>
          </form>
          <aside className="summary-card prose">
            <p><strong>{t("emailLabel")}:</strong> <span dir="ltr">hello@khizana.example</span></p>
            <p><strong>{t("phoneLabel")}:</strong> <span dir="ltr">+90 555 000 1122</span></p>
            <p><strong>{t("addressLabel")}:</strong> {t("addressValue")}</p>
            <div className="socials dark">
              {["Instagram", "Facebook", "TikTok", "WhatsApp"].map((s) => (
                <button key={s} type="button" aria-label={s} onClick={() => toast(s)}>{s[0]}</button>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export function SizeGuidePage() {
  const { t } = useStore();
  const rows = [
    ["XS", "80–84", "62–66", "86–90"], ["S", "84–88", "66–70", "90–94"],
    ["M", "88–94", "70–76", "94–100"], ["L", "94–100", "76–82", "100–106"],
    ["XL", "100–107", "82–89", "106–113"], ["XXL", "107–114", "89–96", "113–120"],
  ];
  return (
    <main>
      <PageHead eyebrow={t("footerHelp")} title={t("sizeGuideTitle")} text={t("sizeGuideText")} />
      <section className="page-narrow">
        <div className="card-box">
          <div className="table-wrap">
            <table className="size-table">
              <thead><tr><th>{t("colSize")}</th><th>{t("colChest")}</th><th>{t("colWaist")}</th><th>{t("colHip")}</th></tr></thead>
              <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <Link className="btn btn-olive" href="/shop">{t("continueShopping")}</Link>
        </div>
      </section>
    </main>
  );
}

export function FaqPage() {
  const { t, lang } = useStore();
  const [trackNo, setTrackNo] = useState("");
  const [trackResult, setTrackResult] = useState("");
  const faqs: { q: Record<Lang, string>; a: Record<Lang, string> }[] = [
    { q: { en: "How do I find my size?", ar: "كيف أعرف مقاسي؟" },
      a: { en: "Open the Size Guide and compare your measurements with the table. Between sizes, go larger for relaxed cuts.", ar: "افتح دليل المقاسات وقارن قياساتك بالجدول، وإذا وقعت بين مقاسين اختر الأكبر للقصّات المريحة." } },
    { q: { en: "Is shipping free?", ar: "هل الشحن مجاني؟" },
      a: { en: "Yes, on orders over $150.00. Below that a flat $12.00 fee applies, and delivery takes 2–5 business days.", ar: "نعم للطلبات فوق $150.00، ودون ذلك رسم ثابت $12.00، والتوصيل خلال 2–5 أيام عمل." } },
    { q: { en: "Can I return or exchange?", ar: "هل يمكنني الإرجاع أو الاستبدال؟" },
      a: { en: "Within 30 days of delivery, in original condition with tags. Refunds land in 5–7 business days.", ar: "خلال 30 يوماً من الاستلام بحالتها الأصلية مع البطاقات، ويصلك المبلغ خلال 5–7 أيام عمل." } },
    { q: { en: "How do I track my order?", ar: "كيف أتتبع طلبي؟" },
      a: { en: "Use the tracking box below with the order number shown at confirmation.", ar: "استخدم خانة التتبع بالأسفل برقم الطلب الذي ظهر عند التأكيد." } },
  ];
  return (
    <main>
      <PageHead eyebrow={t("footerHelp")} title={t("faqTitle")} />
      <section className="page-narrow">
        <div className="card-box">
          {faqs.map((f, i) => (
            <details key={i} className="faq-item" open={i === 0}>
              <summary>{f.q[lang]}</summary>
              <p>{f.a[lang]}</p>
            </details>
          ))}
          <div id="track" className="track-box">
            <h3>{t("trackTitle")}</h3>
            <p>{t("trackText")}</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              setTrackResult(trackNo.trim() ? t("trackResult", { no: trackNo.trim() }) : t("trackEmpty"));
            }}>
              <input value={trackNo} onChange={(e) => setTrackNo(e.target.value)} placeholder={t("trackPlaceholder")} aria-label={t("orderNumber")} dir="ltr" />
              <button className="btn btn-olive" type="submit">{t("trackBtn")}</button>
            </form>
            {trackResult && <p className="track-result">{trackResult}</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
