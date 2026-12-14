import Link from "next/link";
import type { ReactNode } from "react";
import { alanlar, type Alan } from "@/content/alanlar";
import { Ikon, cx } from "@/components/ui";

/* Alan çizimleri: online seans çizimiyle aynı dil — düz dolgu, mürekkep çizgi, yüz detayı yok. */
const M = "var(--murekkep)";
const cizgi = { fill: "none", stroke: M, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const CIZIMLER: Record<string, ReactNode> = {
  // Kelime kartları ve büyüyen noktalar: kelimeler çoğalıyor
  "gecikmis-dil-ve-konusma": (
    <>
      <rect x={58} y={40} width={96} height={70} rx={6} fill="var(--zeytin-acik)" stroke={M} strokeWidth={2} transform="rotate(-8 106 75)" />
      <rect x={82} y={36} width={96} height={70} rx={6} fill="var(--kart)" stroke={M} strokeWidth={2} transform="rotate(4 130 71)" />
      <text x={130} y={80} textAnchor="middle" fontSize={24}>ma·ma</text>
      <circle cx={190} cy={40} r={3.5} fill="var(--nar)" />
      <circle cx={201} cy={31} r={5} fill="var(--nar)" />
      <circle cx={215} cy={20} r={7} fill="var(--nar)" />
    </>
  ),
  // Ses değiştirme: k → t
  "artikulasyon-ve-fonolojik-bozukluklar": (
    <>
      <path d="M78 40C96 14 144 14 162 40" {...cizgi} strokeDasharray="3 6" />
      <path d="M154 33l8 7-10 2" {...cizgi} />
      <rect x={46} y={46} width={62} height={62} rx={6} fill="var(--kart)" stroke={M} strokeWidth={2} />
      <text x={77} y={91} textAnchor="middle" fontSize={40} fill="var(--nar)">k</text>
      <rect x={132} y={46} width={62} height={62} rx={6} fill="var(--kagit)" stroke={M} strokeWidth={2} strokeDasharray="5 5" />
      <text x={163} y={91} textAnchor="middle" fontSize={40} fill="var(--murekkep-acik)">t</text>
      <text x={77} y={130} textAnchor="middle" fontSize={15}>ke·di</text>
      <text x={163} y={130} textAnchor="middle" fontSize={15} fill="var(--murekkep-acik)">te·di</text>
    </>
  ),
  // Takılan sesler, ardından akan dalga
  kekemelik: (
    <>
      {[46, 74, 102].map((x, i) => (
        <g key={x} opacity={1 - i * 0.22}>
          <circle cx={x} cy={75} r={12} fill="var(--nar)" />
          <text x={x} y={81} textAnchor="middle" fontSize={17} fill="var(--kagit)">b</text>
        </g>
      ))}
      <path d="M124 75c9-20 21-20 30 0s21 20 30 0 21-20 30 0" fill="none" stroke="var(--zeytin)" strokeWidth={5} strokeLinecap="round" />
      <path d="M30 112h180" {...cizgi} strokeDasharray="2 6" opacity={0.5} />
    </>
  ),
  // Ortak dikkat: iki kişi aynı nesneye bakıyor
  "otizm-spektrumunda-iletisim": (
    <>
      <path d="M84 58L114 98" {...cizgi} strokeDasharray="2 6" />
      <path d="M160 74L130 98" {...cizgi} strokeDasharray="2 6" />
      <circle cx={72} cy={50} r={14} fill="var(--zeytin)" />
      <path d="M46 122c2-30 13-44 26-44s24 14 26 44z" fill="var(--zeytin)" />
      <circle cx={170} cy={68} r={11} fill="var(--nar)" />
      <path d="M150 122c2-22 9-32 20-32s18 10 20 32z" fill="var(--nar)" />
      <rect x={111} y={100} width={22} height={22} rx={3} fill="var(--hardal)" />
      <path d="M30 122h180" {...cizgi} />
    </>
  ),
  // Aranan kelime: eksik harfler
  "afazi-ve-norojenik-bozukluklar": (
    <>
      <rect x={34} y={42} width={172} height={70} rx={8} fill="var(--kart)" stroke={M} strokeWidth={2} />
      <text x={92} y={88} textAnchor="end" fontSize={30}>ke</text>
      <rect x={98} y={60} width={20} height={34} rx={3} fill="none" stroke="var(--nar)" strokeWidth={2} strokeDasharray="4 4" />
      <rect x={124} y={60} width={20} height={34} rx={3} fill="none" stroke="var(--nar)" strokeWidth={2} strokeDasharray="4 4" />
      <text x={150} y={88} fontSize={30}>me</text>
      <circle cx={108} cy={128} r={3} fill="var(--nar)" />
      <circle cx={120} cy={128} r={3} fill="var(--nar)" opacity={0.6} />
      <circle cx={132} cy={128} r={3} fill="var(--nar)" opacity={0.3} />
    </>
  ),
  // Ev: seanslar arasındaki günler
  "aile-danismanligi-ve-ev-programlari": (
    <>
      <path d="M62 122V72l58-38 58 38v50" fill="var(--kart)" stroke={M} strokeWidth={2.4} strokeLinejoin="round" />
      <rect x={146} y={80} width={18} height={18} rx={2} fill="var(--hardal)" />
      <circle cx={102} cy={84} r={9} fill="var(--zeytin)" />
      <path d="M88 122c1-18 7-27 14-27s13 9 14 27z" fill="var(--zeytin)" />
      <circle cx={132} cy={96} r={7} fill="var(--nar)" />
      <path d="M121 122c1-12 5-18 11-18s10 6 11 18z" fill="var(--nar)" />
      <path d="M40 122h160" {...cizgi} />
    </>
  ),
};

const ZEMINLER = ["var(--nar-acik)", "var(--zeytin-acik)", "var(--kagit-koyu)"];

export function AlanCizimi({ alan, className }: { alan: Alan; className?: string }) {
  const sira = alanlar.indexOf(alan);
  return (
    <div className={cx("fs-alan-cizim", className)} style={{ background: ZEMINLER[sira % ZEMINLER.length] }}>
      <svg viewBox="0 0 240 150" aria-hidden="true" focusable="false">
        {CIZIMLER[alan.slug]}
      </svg>
    </div>
  );
}

export function AlanEtiketleri({ alan }: { alan: Alan }) {
  return (
    <p className="fs-area__who">
      <span className="fs-sr">Kimlerle: </span>
      {alan.kim.map((k) => (
        <span key={k} className={cx("fs-tag", k === "Yetişkin" && "fs-tag--yetiskin")}>{k}</span>
      ))}
    </p>
  );
}

export function AlanKartlari() {
  return (
    <ol className="fs-alanlar">
      {alanlar.map((a) => (
        <li key={a.slug} id={`alan-${a.no}`} className="fs-alan fs-rv">
          <Link className="fs-alan__link" href={`/calisma-alanlari/${a.slug}`}>
            <AlanCizimi alan={a} />
            <div className="fs-alan__body">
              <span className="fs-num" aria-hidden="true">{a.no}</span>
              <h3 className="fs-h3">{a.ad}</h3>
              <p className="fs-p">{a.ozet}</p>
              <AlanEtiketleri alan={a} />
              <span className="fs-alan__git">
                Ayrıntılar
                <Ikon ad="ok" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
