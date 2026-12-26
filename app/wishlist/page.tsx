"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { PageHead, ProductCard } from "@/components/chrome";

export default function WishlistPage() {
  const { t, favorites } = useStore();
  const items = PRODUCTS.filter((p) => favorites.includes(p.id));
  return (
    <main>
      <PageHead eyebrow={t("shop")} title={`${t("wishlist")} (${items.length})`} />
      <section className="shop" style={{ marginTop: 0 }}>
        {items.length === 0 ? (
          <div className="empty-state">
            
            <h3>{t("wishlistEmpty")}</h3>
            <p>{t("wishlistEmptyText")}</p>
            <Link className="btn btn-olive" href="/shop">{t("browsePieces")}</Link>
          </div>
        ) : (
          <div className="product-grid">
            {items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </section>
    </main>
  );
}
