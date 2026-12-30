import Link from "next/link";
import { site, waLink } from "@/content/site";
import type { ReactNode } from "react";
import { Bolum, Buton, Fotograf, Ikon, Isaret, cx } from "@/components/ui";
import { AlanKartlari } from "@/components/alanlar";

/* ───────── Giriş ───────── */
export function NotKarti() {
  return (
    <aside className="fs-note" aria-label="Kişiye özel destek">
      <div className="fs-note__head">
        <b>Kişiye özel destek</b>
        <span>yüz yüze · online</span>
      </div>
      <p className="fs-note__metin">
        Her bireyin iletişim yolculuğuna özel, bilimsel temelli terapi yaklaşımları.
      </p>
    </aside>
  );
}

export function Giris() {
  const foto = site.foto;
  return (
    <section className={cx("fs-hero", foto && "fs-hero--foto")} aria-labelledby="giris-b">
      <div className="fs-wrap">
        <div className="fs-hero__grid">
          <div className="fs-hero__text">
            <p className="fs-kicker"><span>Muğla dil ve konuşma terapisti<span className="fs-kicker__ek"> · Yüz yüze ve online</span></span></p>
            <h1 className="fs-display" id="giris-b">
              Konuşmanın gücünü{" "}
              <span className="fs-wave">
                birlikte keşfedelim.
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 7c12-5 22-5 33 0s22 5 33 0 22-5 33 0 22 5 33 0 22-5 33 0 21 4 31 1" />
                </svg>
              </span>
            </h1>
            <p className="fs-lead">
              Merhaba, ben Feyza Şahan. Çocuk ve yetişkinlerde dil ve konuşma bozukluklarına yönelik, bilimsel temelli
              ve kişiye özel terapi süreçleri yürütüyorum: Muğla&apos;da yüz yüze, Türkiye&apos;nin her yerinden online.
            </p>
            <div className="fs-hero__cta">
              <Buton href="/iletisim" ikon="ok">Ön görüşme için yazın</Buton>
              <Buton href="/calisma-alanlari" tur="cizgi">Çalışma alanlarım</Buton>
            </div>
            <ul className="fs-hero__meta" aria-label="Kısaca">
              <li>Hacettepe DKT mezunu</li>
              <li>Çocuk ve yetişkin</li>
              <li>Yüz yüze ve online</li>
            </ul>
          </div>
          <div className="fs-hero__aside">
            {foto && (
              <Fotograf
                src={foto}
                alt="DKT Feyza Şahan, oyuncak ve kitaplarla dolu terapi odasında gülümsüyor"
                ton="dogal"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 62vw, 82vw"
                oncelik
                className="fs-hero__foto"
              />
            )}
            <NotKarti />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Çalışma alanları (ana sayfada özet; ayrıntı /calisma-alanlari) ───────── */
export function CalismaAlanlari() {
  return (
    <Bolum
      id="alanlar"
      no="01"
      etiket="Klinik yaklaşım"
      baslik="Çalışma alanlarım"
      giris="Her yaş grubuna özel, bilimsel temelli ve etik değerlere bağlı yüz yüze ve online terapi hizmetleri sunuyorum."
    >
      <AlanKartlari />
    </Bolum>
  );
}

/* ───────── Süreç ───────── */
export function Surec({ no = "02", etiket = "Süreç" }: { no?: string; etiket?: string }) {
  return (
    <Bolum
      id="surec"
      no={no}
      etiket={etiket}
      zemin="koyu"
      baslik="Nasıl çalışıyorum?"
      giris="Yüz yüze ve online terapi süreçlerini güvenli, şeffaf ve yapılandırılmış adımlarla yürütüyorum."
    >
      <ol className="fs-steps fs-steps--3">
        {site.adimlar.map((a, i) => (
          <li key={a.ad} className={cx("fs-step fs-rv", i === 0 && "fs-step--ilk")}>
            <span className="fs-step__dot" aria-hidden="true">{i + 1}</span>
            <div className="fs-step__body">
              <h3 className="fs-h3">{a.ad}</h3>
              <p className="fs-p">{a.acik}</p>
            </div>
          </li>
        ))}
      </ol>
    </Bolum>
  );
}

/* ───────── Kimler için ───────── */
export function KimlerIcin() {
  const k = site.kimlerIcin;
  return (
    <Bolum id="kimler-icin" no="03" etiket="Kapsayıcı terapi modeli" baslik={k.baslik} giris={k.aciklama}>
      <ul className="fs-donemler">
        {k.donemler.map((d) => (
          <li key={d.ad} className="fs-donem fs-rv">
            <span className="fs-tag">{d.rozet}</span>
            <h3 className="fs-h3">{d.ad}</h3>
            <p className="fs-p">{d.acik}</p>
          </li>
        ))}
      </ul>
      <p className="fs-after fs-rv"><strong>{k.kapanis}</strong></p>
    </Bolum>
  );
}

/* ───────── Hakkımda ───────── */
export function Hakkimda() {
  return (
    <Bolum id="hakkimda" no="04" etiket="Hakkımda" baslik="Her bireyin iletişim yolculuğu birbirinden farklıdır">
      <div className="fs-about">
        <div className="fs-portrait fs-rv">
          <Fotograf
            src={site.foto}
            alt="DKT Feyza Şahan'ın portresi"
            ton="dogal"
            egik={false}
            oran="1 / 1"
            odak="50% 22%"
            sizes="(min-width: 1024px) 360px, 140px"
          />
          <p className="fs-portrait__cap">
            <span className="fs-portrait__ipa">DKT Feyza Şahan</span>
            Dil ve konuşma terapisti · Muğla
          </p>
        </div>
        <div className="fs-about__text fs-rv">
          <p className="fs-p">
            Merhaba, ben <strong>Feyza Şahan</strong>. Dil ve konuşma terapisti olarak iletişimin yaşam kalitesindeki
            hayati yerinin farkındayım.
          </p>
          <p className="fs-p">
            Terapi sürecini bilimsel temellere dayalı, danışan odaklı ve tamamen kişiye özel bir yaklaşımla
            yürütüyorum. Seanslarımı Muğla&apos;da yüz yüze, Türkiye&apos;nin her yerinden online olarak yapıyorum.
          </p>
          <ul className="fs-ilkeler">
            <li><b>Danışan odaklı</b><span>Güvenli ve destekleyici süreç.</span></li>
            <li><b>Bilimsel yaklaşım</b><span>Kanıta dayalı, güncel yöntemler.</span></li>
          </ul>
          <ol className="fs-edu" aria-label="Eğitim bilgileri">
            {site.egitim.map((e) => (
              <li key={e.okul}>
                <span className={cx("fs-edu__yil", e.suruyor && "fs-edu__yil--suruyor")}>{e.yil}</span>
                <div>
                  <b>{e.okul}</b>
                  <span>{e.bolum}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Bolum>
  );
}

/* ───────── Alt bilgi ───────── */
export function Altbilgi() {
  return (
    <footer className="fs-footer" id="altbilgi">
      <div className="fs-wrap">
        <div className="fs-footer__top">
          <div className="fs-footer__sig">
            <Isaret boyut={44} />
            <span className="fs-logo__ad">{site.ad}</span>
            <p>
              Çocuk ve yetişkinlerde dil ve konuşma bozukluklarına yönelik, bilimsel temelli ve kişiye özel yüz yüze
              ve online terapi hizmetleri sunuyorum.
            </p>
          </div>
          <div>
            <h2>İletişim</h2>
            <ul>
              <li><a href={site.telefonHref}>{site.telefon}</a></li>
              <li><a href={`mailto:${site.eposta}`}>{site.eposta}</a></li>
              <li><a href={site.instagramHref} target="_blank" rel="noopener">Instagram · {site.instagram}</a></li>
            </ul>
          </div>
          <div>
            <h2>Ulaşılabilir saatler</h2>
            <dl className="fs-hours">
              {site.saatler.map(([gun, saat]) => (
                <div key={gun}>
                  <dt>{gun}</dt>
                  <dd>{saat}</dd>
                </div>
              ))}
            </dl>
            <p className="fs-footer__not">Seans saatleri sizinle birlikte planlanır.</p>
          </div>
        </div>
        <div className="fs-footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.ad} · <span className="fs-nowrap">Son güncelleme: {site.sonGuncelleme}</span> · <span className="fs-nowrap">Site sorumlusu: {site.ad},</span>{" "}
            <a href={`mailto:${site.eposta}`}>{site.eposta}</a>
          </span>
          <nav aria-label="Yasal metinler">
            <Link href="/kvkk">KVKK Aydınlatma Metni</Link>
            <Link href="/gizlilik">Gizlilik Politikası</Link>
            <Link href="/cerez">Çerez Politikası</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/* ───────── Sabit WhatsApp ───────── */
export function WhatsAppButonu() {
  return (
    <a className="fs-fab" href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp'tan yazın (yeni sekmede açılır)">
      <Ikon ad="wa" />
      <span>WhatsApp</span>
    </a>
  );
}

/* ───────── Alt sayfa başlığı ───────── */
type SayfaBasiProps = {
  yol: { href?: string; ad: string }[];
  kicker: string;
  baslik: string;
  giris: string;
  children?: ReactNode;
  yan?: ReactNode;
};

export function SayfaBasi({ yol, kicker, baslik, giris, children, yan }: SayfaBasiProps) {
  return (
    <section className="fs-sayfa-basi" aria-labelledby="sayfa-b">
      <div className="fs-wrap">
        <div className="fs-sayfa-basi__grid">
          <div className="fs-sayfa-basi__text">
            <p className="fs-doc__yol">
              {yol.map((y, i) => (
                <span key={y.ad}>
                  {i > 0 && " / "}
                  {y.href ? <Link href={y.href}>{y.ad}</Link> : y.ad}
                </span>
              ))}
            </p>
            <p className="fs-kicker">{kicker}</p>
            <h1 className="fs-display" id="sayfa-b">{baslik}</h1>
            <p className="fs-lead">{giris}</p>
            {children}
          </div>
          {yan && <div className="fs-sayfa-basi__aside">{yan}</div>}
        </div>
      </div>
    </section>
  );
}

/* ───────── Ön görüşme çağrısı ─────────
   Koyu (gece) ya da açık zeminde; alt bilgiden hemen önce açık zemin kullanın. */
type CagriProps = { id?: string; no?: string; baslik: string; giris: string; gece?: boolean };

export function OnGorusmeCagri({ id, no, baslik, giris, gece }: CagriProps) {
  return (
    <section id={id} className={cx("fs-sec", gece && "fs-sec--gece")} aria-labelledby={`${id ?? "cagri"}-b`}>
      <div className="fs-wrap">
        <div className="fs-cagri fs-rv">
          <p className="fs-kicker">
            {no && <span className="fs-num" style={{ color: "inherit" }}>{no}</span>}
            İletişime geçin
          </p>
          <h2 className="fs-h2" id={`${id ?? "cagri"}-b`}>{baslik}</h2>
          <p className="fs-lead">{giris}</p>
          <div className="fs-cagri__cta">
            <Buton href={waLink()} tur="wa" ikonOnce="wa" yeniSekme>WhatsApp&apos;tan yaz</Buton>
            <Buton href={`mailto:${site.eposta}`} tur="cizgi" ikonOnce="eposta">E-posta gönder</Buton>
          </div>
          <p className="fs-cagri__liste">
            <a href={site.telefonHref}>{site.telefon}</a>
            <a href={`mailto:${site.eposta}`}>{site.eposta}</a>
            <span>Muğla&apos;da yüz yüze · Türkiye geneli online</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── İletişim kanalları (form yok: site kişisel veri toplamaz) ───────── */
export function IletisimKanallari() {
  const kanallar = [
    { ikon: "wa" as const, ad: "WhatsApp", deger: site.telefon, acik: "En hızlısı. Kısa bir mesaj bırakın, uygun olduğum ilk anda dönerim.", href: waLink(), yeniSekme: true, eylem: "WhatsApp'tan yaz", tur: "wa" as const },
    { ikon: "telefon" as const, ad: "Telefon", deger: site.telefon, acik: "Her gün 09.00 – 22.00 arasında arayabilirsiniz. Seanstaysam dönüş yaparım.", href: site.telefonHref, eylem: "Ara", tur: "cizgi" as const },
    { ikon: "eposta" as const, ad: "E-posta", deger: site.eposta, acik: "Uzun anlatmak isterseniz e-posta daha rahat olabilir.", href: `mailto:${site.eposta}`, eylem: "E-posta gönder", tur: "cizgi" as const },
  ];
  return (
    <div className="fs-kanallar">
      <ul className="fs-kanal-liste">
        {kanallar.map((k) => (
          <li key={k.ad} className="fs-kanal fs-rv">
            <span className="fs-kanal__ikon"><Ikon ad={k.ikon} /></span>
            <h3 className="fs-h3">{k.ad}</h3>
            <a className="fs-kanal__deger" href={k.href} target={k.yeniSekme ? "_blank" : undefined} rel={k.yeniSekme ? "noopener" : undefined}>{k.deger}</a>
            <p className="fs-p">{k.acik}</p>
            <Buton href={k.href} tur={k.tur} ikonOnce={k.ikon} tam yeniSekme={k.yeniSekme}>{k.eylem}</Buton>
          </li>
        ))}
      </ul>
      <div className="fs-kanal-alt">
        <div className="fs-kanal-bilgi fs-rv">
          <span className="fs-kanal-bilgi__ikon"><Ikon ad="saat" /></span>
          <div>
            <h3 className="fs-kanal-bilgi__baslik">Ulaşılabilir saatler</h3>
            {site.saatler.map(([gun, saat]) => (
              <p key={gun} className="fs-kanal-bilgi__saat">
                {gun} <b>{saat}</b>
              </p>
            ))}
            <p className="fs-kanal-bilgi__metin">Seans saatlerini sizinle birlikte planlıyoruz. Seanstaysam mesajınıza ilk boş anımda dönerim.</p>
          </div>
        </div>
        <div className="fs-kanal-bilgi fs-rv">
          <span className="fs-kanal-bilgi__ikon"><Ikon ad="kilit" /></span>
          <div>
            <h3 className="fs-kanal-bilgi__baslik">Gizliliğiniz</h3>
            <p className="fs-kanal-bilgi__metin">
              İlk mesajınızda rapor ya da tanı paylaşmanıza gerek yok; bunları ön görüşmede konuşuruz. Mesajlarınız
              yalnızca size dönüş yapmak için kullanılır.
            </p>
            <Link className="fs-kanal-bilgi__link" href="/kvkk">
              KVKK Aydınlatma Metni
              <Ikon ad="ok" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
