import Link from "next/link";
import type { YasalMetin } from "@/content/legal";
import { Ikon, Logo } from "@/components/ui";
import { Altbilgi } from "@/components/sections";

const sira = (i: number) => String(i + 1).padStart(2, "0");

export function MetinSayfasi({ metin: d }: { metin: YasalMetin }) {
  return (
    <>
      <header className="fs-header">
        <div className="fs-wrap">
          <div className="fs-header__bar">
            <Logo href="/" />
            <Link className="fs-geri" href="/">
              <Ikon ad="ok" className="fs-ico--ters" />
              Ana sayfa
            </Link>
          </div>
        </div>
      </header>
      <main className="fs-sec fs-doc">
        <div className="fs-wrap">
          <p className="fs-doc__taslak" role="note">
            <b>Taslak metin. </b>
            Köşeli parantezli kısımlar ve metnin tamamı bir hukukçu tarafından kontrol edilecektir.
          </p>
          <div className="fs-grid">
            <nav className="fs-grid__side fs-doc__toc" aria-label="Bu sayfada">
              <p className="fs-kicker">Bu sayfada</p>
              <ol>
                {d.bolumler.map((b, i) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`}>
                      <span className="fs-num">{sira(i)}</span>
                      {b.b}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <article className="fs-grid__main fs-doc__body">
              <header className="fs-intro">
                <p className="fs-doc__yol">
                  <Link href="/">Ana sayfa</Link> / {d.baslik}
                </p>
                <h1 className="fs-h2">{d.baslik}</h1>
                <p className="fs-small">Son güncelleme: {d.guncelleme}</p>
                <p className="fs-lead">{d.giris}</p>
              </header>
              {d.bolumler.map((b, i) => (
                <section key={b.id} id={b.id} className="fs-doc__sec">
                  <h2 className="fs-h3">
                    <span className="fs-num">{sira(i)}</span>
                    {b.b}
                  </h2>
                  {b.p?.map((t) => <p key={t} className="fs-p">{t}</p>)}
                  {b.l && (
                    <ul className="fs-doc__list">
                      {b.l.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </article>
          </div>
        </div>
      </main>
      <Altbilgi />
    </>
  );
}
