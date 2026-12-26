"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useStore } from "@/lib/store";
import { Icon } from "@/components/icons";
import { PageHead } from "@/components/chrome";

export default function LoginPage() {
  const { t, user, login, logout, toast } = useStore();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.password.length < 4) {
      setError(t("loginError"));
      toast(t("loginError"));
      return;
    }
    const name = form.name.trim() || form.email.split("@")[0];
    login(name, form.email.trim());
    router.push("/shop");
  };

  return (
    <main>
      <PageHead eyebrow={t("account")} title={t("loginTitle")} text={t("loginText")} />
      <section className="page-narrow">
        <div className="card-box login-card">
          {user ? (
            <div className="success">
              
              <h2>{t("loggedInAs", { name: user.name })}</h2>
              <p dir="ltr">{user.email}</p>
              <div className="checkout-nav">
                <Link className="btn btn-olive grow" href="/shop">{t("continueShopping")}</Link>
                <button className="btn btn-outline grow" onClick={logout}>{t("logout")}</button>
              </div>
            </div>
          ) : (
            <form className="form-grid" onSubmit={submit}>
              <label className="full">{t("fullName")}
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
              </label>
              <label className="full">{t("email")}
                <input type="email" dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
              </label>
              <label className="full">{t("password")}
                <input type="password" dir="ltr" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" />
              </label>
              {error && <p className="error-msg full" role="alert">{error}</p>}
              <button className="btn btn-olive full" type="submit">{t("signIn")}</button>
              <Link className="btn btn-outline full" href="/checkout">{t("guestCheckout")}</Link>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
