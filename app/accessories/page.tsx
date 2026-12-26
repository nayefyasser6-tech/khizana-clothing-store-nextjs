"use client";
import { ShopClient } from "@/components/shop";
import { useStore } from "@/lib/store";
export default function Page() { const { t } = useStore(); return <ShopClient initial="accessories" title={t("accessories")} />; }
