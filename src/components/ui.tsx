import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/* İşaret: "Söz sırası" — bir bütünün kaydırılmış iki yarısı */
const TONLAR = {
  nar: ["var(--nar)", "var(--zeytin)"],
  ters: ["var(--kagit)", "var(--hardal)"],
  murekkep: ["var(--murekkep)", "var(--murekkep)"],
} as const;

export function Isaret({ ton = "nar", boyut = 40, etiket }: { ton?: keyof typeof TONLAR; boyut?: number; etiket?: string }) {
  const t = TONLAR[ton];
  const kucuk = boyut <= 20;
  return (
    <svg
      className="fs-isaret"
      viewBox={kucuk ? "0 0 16 16" : "0 0 64 64"}
      width={boyut}
      height={boyut}
      role={etiket ? "img" : undefined}
      aria-label={etiket}
      aria-hidden={etiket ? undefined : true}
      focusable="false"
    >
      {kucuk ? (
        <>
          <path fill={t[0]} d="M1 7.2a6 6 0 0 1 12 0z" />
          <path fill={t[1]} d="M3 8.8a6 6 0 0 0 12 0z" />
        </>
      ) : (
        <>
          <path className="fs-isaret__ust" fill={t[0]} d="M5 29a23 23 0 0 1 46 0z" />
          <path className="fs-isaret__alt" fill={t[1]} d="M13 35a23 23 0 0 0 46 0z" />
        </>
      )}
    </svg>
  );
}

export function Logo({ href = "#ust" }: { href?: string }) {
  return (
    <Link className="fs-logo" href={href} aria-label={`${site.ad}, ${site.unvan} — ana sayfa`}>
      <Isaret />
      <span>
        <span className="fs-logo__ad">{site.ad}</span>
        <span className="fs-logo__unvan">{site.unvan}</span>
      </span>
    </Link>
  );
}

/* İkonlar: 24px ızgara, 1.8 çizgi, yuvarlak uç */
const IKON = {
  ok: "M5 12h14M13 6l6 6-6 6",
  wa: "M4.5 19.5l1.2-3.6A8 8 0 1 1 8.3 18.4zM9 10.5h.01M12 10.5h.01M15 10.5h.01",
  telefon: "M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z",
  eposta: "M3.5 6.5h17v11h-17zM4 7l8 6 8-6",
  instagram: "M4 8.5A4.5 4.5 0 0 1 8.5 4h7A4.5 4.5 0 0 1 20 8.5v7a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 15.5zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM16.8 7.2h.01",
  saat: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3 2",
  konum: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  menu: "M4 8h16M4 16h16",
  kapat: "M6 6l12 12M18 6L6 18",
  uyari: "M12 8v5M12 16.5h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  tamam: "M5 12.5l4.5 4.5L19 7.5",
  laptop: "M5 6h14v9H5zM3 18.5h18",
  kilit: "M6.5 11h11v9h-11zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",
};
export type IkonAd = keyof typeof IKON;

export function Ikon({ ad, className }: { ad: IkonAd; className?: string }) {
  return (
    <svg className={cx("fs-ico", className)} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={IKON[ad]} />
    </svg>
  );
}

type ButonProps = {
  href: string;
  tur?: "ana" | "cizgi" | "wa";
  tam?: boolean;
  kucuk?: boolean;
  ikon?: IkonAd;
  ikonOnce?: IkonAd;
  yeniSekme?: boolean;
  children: ReactNode;
};

export function Buton({ href, tur = "ana", tam, kucuk, ikon, ikonOnce, yeniSekme, children }: ButonProps) {
  const className = cx("fs-btn", `fs-btn--${tur}`, tam && "fs-btn--tam", kucuk && "fs-btn--kucuk");
  const ic = (
    <>
      {ikonOnce && <Ikon ad={ikonOnce} />}
      <span>{children}</span>
      {ikon && <Ikon ad={ikon} />}
    </>
  );
  if (href.startsWith("/")) return <Link className={className} href={href}>{ic}</Link>;
  return (
    <a className={className} href={href} target={yeniSekme ? "_blank" : undefined} rel={yeniSekme ? "noopener" : undefined}>
      {ic}
    </a>
  );
}

/* Bölüm: defter kenarı düzeni — numara ve etiket solda, içerik sağda */
type BolumProps = {
  id: string;
  no: string;
  etiket: string;
  baslik: string;
  giris?: string;
  zemin?: "koyu";
  children: ReactNode;
};

export function Bolum({ id, no, etiket, baslik, giris, zemin, children }: BolumProps) {
  return (
    <section id={id} className={cx("fs-sec", zemin && `fs-sec--${zemin}`)} aria-labelledby={`${id}-b`}>
      <div className="fs-wrap">
        <div className="fs-grid">
          <div className="fs-grid__side fs-rv">
            <p className="fs-kicker">
              <span className="fs-num">{no}</span>
              {etiket}
            </p>
          </div>
          <div className="fs-grid__main">
            <div className="fs-intro fs-rv">
              <h2 className="fs-h2" id={`${id}-b`}>{baslik}</h2>
              {giris && <p className="fs-lead">{giris}</p>}
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Fotoğraf: deftere bantlanmış baskı, mürekkep / nar duotone */
type FotografProps = {
  src: string | null;
  alt: string;
  ton?: "murekkep" | "nar" | "dogal";
  egik?: boolean;
  oran?: string;
  odak?: string;
  sizes: string;
  oncelik?: boolean;
  className?: string;
};

export function Fotograf({ src, alt, ton = "murekkep", egik = true, oran = "4 / 5", odak = "50% 30%", sizes, oncelik, className }: FotografProps) {
  const style: CSSProperties = { aspectRatio: oran };
  return (
    <figure className={cx("fs-foto", `fs-foto--${ton}`, egik && "fs-foto--egik", className)}>
      <div className="fs-foto__baski" style={style}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} preload={oncelik} loading={oncelik ? "eager" : undefined} style={{ objectPosition: odak }} />
        ) : (
          <div className="fs-foto__bos">
            <Isaret boyut={72} />
            <span>Portre buraya</span>
          </div>
        )}
      </div>
    </figure>
  );
}
