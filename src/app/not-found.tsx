import type { Metadata } from "next";
import { waLink } from "@/content/site";
import { Buton, Isaret, Logo } from "@/components/ui";
import { Altbilgi } from "@/components/sections";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <header className="fs-header">
        <div className="fs-wrap">
          <div className="fs-header__bar">
            <Logo href="/" />
          </div>
        </div>
      </header>
      <main className="fs-404">
        <div className="fs-wrap fs-404__in">
          <div className="fs-404__isaret" aria-hidden="true">
            <Isaret boyut={120} />
          </div>
          <p className="fs-kicker">
            <span className="fs-num">4·0·4</span>
            Sayfa bulunamadı
          </p>
          <h1 className="fs-display">Bu sayfa burada değil.</h1>
          <p className="fs-lead">
            Bağlantı eskimiş ya da bir harfi eksik yazılmış olabilir. Ana sayfaya dönebilir ya da aradığınızı doğrudan
            bana sorabilirsiniz.
          </p>
          <div className="fs-hero__cta">
            <Buton href="/" ikon="ok">Ana sayfaya dön</Buton>
            <Buton href={waLink()} tur="cizgi" ikonOnce="wa" yeniSekme>WhatsApp&apos;tan sor</Buton>
          </div>
        </div>
      </main>
      <Altbilgi />
    </>
  );
}
