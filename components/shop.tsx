"use client";

import { useEffect, useMemo, useState } from "react";
import { ALL_COLORS, ALL_SIZES, CategoryKey, money, PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { PageHead, ProductCard } from "./chrome";
import { Icon } from "./icons";

export type ShopFilter = "all" | "new" | "sale" | CategoryKey;

export function ShopClient({ initial = "all", title, eyebrow }: { initial?: ShopFilter; title?: string; eyebrow?: string }) {
  const { t, lang } = useStore();
  const [category, setCategory] = useState<ShopFilter>(initial);
  const [query, setQuery] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [colorFilter, setColorFilter] = useState("");
  const [maxPrice, setMaxPrice] = useState(260);
  const [priceInput, setPriceInput] = useState("260");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => {
    const q = sessionStorage.getItem("khizana-search");
    if (q) { setQuery(q); sessionStorage.removeItem("khizana-search"); }
  }, []);

  const cats: { key: ShopFilter; label: string }[] = [
    { key: "all", label: t("all") },
    { key: "new", label: t("newIn") },
    { key: "women", label: t("women") },
    { key: "men", label: t("men") },
    { key: "shoes", label: t("shoes") },
    { key: "accessories", label: t("accessories") },
    { key: "suits", label: t("suits") },
    { key: "sale", label: t("sale") },
  ];

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (category === "new" && !p.isNew) return false;
      if (category === "sale" && !p.oldPrice) return false;
      if (category !== "all" && category !== "new" && category !== "sale" && p.category !== category) return false;
      const q = query.trim().toLowerCase();
      if (q && !(p.name.en + p.name.ar + p.description.en + p.description.ar).toLowerCase().includes(q)) return false;
      if (sizeFilter && !p.sizes.includes(sizeFilter)) return false;
      if (colorFilter && !p.colors.some((c) => c.key === colorFilter)) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "newest") list = [...list].sort((a, b) => Number(b.isNew || false) - Number(a.isNew || false));
    return list;
  }, [category, query, sizeFilter, colorFilter, maxPrice, sort]);

  const clearFilters = () => {
    setCategory(initial); setQuery(""); setSizeFilter(""); setColorFilter(""); setMaxPrice(260); setPriceInput("260"); setSort("featured");
  };

  const heading = title || cats.find((c) => c.key === category)?.label || t("shop");

  return (
    <main>
      <PageHead eyebrow={eyebrow || t("shop")} title={heading} />
      <section className="shop-page">
        <aside className={`sidebar ${filtersOpen ? "open" : ""}`}>
          <div className="sidebar-head">
            <strong>{t("filters")}</strong>
            <button className="icon-btn sidebar-close" aria-label={t("close")} onClick={() => setFiltersOpen(false)}><Icon name="close" /></button>
          </div>
          <div className="filter-group">
            <h4>{t("category")}</h4>
            {cats.map((c) => (
              <button key={c.key} className={category === c.key ? "filter-link on" : "filter-link"} onClick={() => setCategory(c.key)}>
                {c.label}
                <span>{c.key === "all" ? PRODUCTS.length
                  : c.key === "new" ? PRODUCTS.filter((p) => p.isNew).length
                  : c.key === "sale" ? PRODUCTS.filter((p) => p.oldPrice).length
                  : PRODUCTS.filter((p) => p.category === c.key).length}</span>
              </button>
            ))}
          </div>
          <div className="filter-group">
            <h4>{t("size")}</h4>
            <div className="size-chips">
              {ALL_SIZES.map((s) => (
                <button key={s} className={sizeFilter === s ? "size-opt on" : "size-opt"}
                  onClick={() => setSizeFilter(sizeFilter === s ? "" : s)}>
                  {s === "One Size" ? t("oneSize") : s}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h4>{t("color")}</h4>
            <div className="color-list">
              {ALL_COLORS.map((c) => (
                <button key={c.key} className={colorFilter === c.key ? "color-row on" : "color-row"}
                  onClick={() => setColorFilter(colorFilter === c.key ? "" : c.key)}>
                  <i style={{ background: c.hex }} />{c[lang]}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h4>{t("maxPrice")} {money(maxPrice)}</h4>
            <form className="price-form" onSubmit={(e) => { e.preventDefault(); const v = Number(priceInput); if (Number.isFinite(v) && v > 0) setMaxPrice(Math.min(260, Math.max(30, v))); }}>
              <span className="price-field"><span>$</span>
                <input type="number" min={30} max={260} step={5} inputMode="numeric" value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)} aria-label={t("maxPrice")} />
              </span>
              <button type="submit" className="btn btn-olive small">{t("search")}</button>
            </form>
          </div>
          <button className="btn btn-outline wide" onClick={clearFilters}>{t("clearFilters")}</button>
        </aside>
        {filtersOpen && <div className="sidebar-backdrop" onClick={() => setFiltersOpen(false)} />}

        <div className="shop-main">
          <div className="shop-toolbar">
            <label className="search-box grow">
              <Icon name="search" size={19} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("searchPlaceholder")} aria-label={t("search")} />
              {query && <button aria-label={t("clearSearch")} onClick={() => setQuery("")}><Icon name="close" size={17} /></button>}
            </label>
            <button className="btn btn-outline small filters-toggle" onClick={() => setFiltersOpen(true)}><Icon name="sliders" size={18} /> {t("filters")}</button>
            <label className="sort-box">{t("sort")}
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t("sort")}>
                <option value="featured">{t("sortFeatured")}</option>
                <option value="newest">{t("sortNewest")}</option>
                <option value="price-asc">{t("sortPriceAsc")}</option>
                <option value="price-desc">{t("sortPriceDesc")}</option>
                <option value="rating">{t("sortRating")}</option>
              </select>
            </label>
          </div>
          <p className="result-count">{filtered.length} {t("of")} {PRODUCTS.length} {t("pieces")}</p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              
              <h3>{t("noResults")}</h3>
              <p>{t("noResultsText")}</p>
              <button className="btn btn-olive" onClick={clearFilters}>{t("viewAllPieces")}</button>
            </div>
          ) : (
            <div className="product-grid shop-grid">
              {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
