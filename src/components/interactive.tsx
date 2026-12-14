"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Bolum, Buton, Ikon, Logo, cx } from "@/components/ui";

/* ───────── Üst çubuk ───────── */
export function UstCubuk() {
  const [acik, setAcik] = useState(false);
  const yol = usePathname();
  const aktif = (href: string) => (href === "/" ? yol === "/" : !href.includes("#") && yol.startsWith(href)) ? "page" as const : undefined;
  return (
    <header className="fs-header">
      <div className="fs-wrap">
        <div className="fs-header__bar">
          <Logo href="/" />
          <nav className="fs-nav" aria-label="Ana menü">
            {site.nav.map(([href, ad]) => (
              <Link key={href} href={href} aria-current={aktif(href)}>{ad}</Link>
            ))}
          </nav>
          <Buton href="/iletisim" kucuk>İletişim</Buton>
          <button className="fs-menu" type="button" aria-expanded={acik} aria-controls="fs-sheet" onClick={() => setAcik(!acik)}>
            <Ikon ad={acik ? "kapat" : "menu"} />
            <span className="fs-sr">{acik ? "Menüyü kapat" : "Menüyü aç"}</span>
          </button>
        </div>
        {acik && (
          <nav id="fs-sheet" className="fs-sheet" aria-label="Mobil menü">
            {[...site.nav, ["/iletisim", "İletişim"] as const].map(([href, ad], i) => (
              <Link key={href} href={href} aria-current={aktif(href)} onClick={() => setAcik(false)}>
                {ad}
                <span className="fs-num">0{i + 1}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

/* ───────── SSS ───────── */
export function SSS() {
  const [acik, setAcik] = useState(0);
  return (
    <Bolum id="sss" no="05" etiket="SSS" zemin="koyu" baslik="Sıkça sorulan sorular" giris="Terapi süreci hakkında en çok sorulan sorular.">
      <div className="fs-faq fs-rv">
        {site.sss.map((q, i) => {
          const on = acik === i;
          return (
            <div key={q.s} className={cx("fs-faq__item", on && "is-open")}>
              <h3 style={{ margin: 0 }}>
                <button
                  className="fs-faq__q"
                  type="button"
                  id={`sss-q${i}`}
                  aria-expanded={on}
                  aria-controls={`sss-a${i}`}
                  onClick={() => setAcik(on ? -1 : i)}
                >
                  <span>{q.s}</span>
                  <span className="fs-faq__pm" aria-hidden="true" />
                </button>
              </h3>
              <div className="fs-faq__a" id={`sss-a${i}`} role="region" aria-labelledby={`sss-q${i}`} aria-hidden={on ? undefined : true}>
                <div><p>{q.c}</p></div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="fs-small fs-rv">
        <strong>Başka sorularınız mı var?</strong> Benimle <Link href="/iletisim">iletişime geçmekten</Link> çekinmeyin.
      </p>
    </Bolum>
  );
}

/* ───────── Görünme animasyonu ─────────
   .fs-js sınıfı <head> içindeki küçük betikle erkenden eklenir; burada yalnızca
   görünür olan .fs-rv öğelerine .is-in eklenir. */
export function Reveal({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  // Telefonda sabit WhatsApp butonu, hero'daki butonlar geçildikten sonra görünür.
  useEffect(() => {
    const kok = document.documentElement;
    const guncelle = () => kok.classList.toggle("fs-kaydi", window.scrollY > 320);
    guncelle();
    window.addEventListener("scroll", guncelle, { passive: true });
    return () => window.removeEventListener("scroll", guncelle);
  }, []);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".fs-rv:not(.is-in)").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [pathname]);
  return children ?? null;
}
