import Link from "next/link";
import { site, waLink } from "@/content/site";
import type { ReactNode } from "react";
import { Bolum, Buton, Fotograf, Ikon, Isaret, cx } from "@/components/ui";
import { AlanKartlari } from "@/components/alanlar";

/* ───────── Giriş ───────── */
export function NotKarti() {
  return (
    <aside className="fs-note" aria-label="Ön görüşmede neler konuşuruz">
      <div className="fs-note__head">
        <b>Ön görüşmede</b>
        <span>online · kısa tanışma</span>
      </div>
      <ol>
        <li>Sizi ve çocuğunuzu dinlerim.</li>
        <li>Sizi neyin düşündürdüğünü konuşuruz.</li>
        <li>Terapi gerekli mi, açıkça söylerim.</li>
        <li>Sorularınızı yanıtlarım.</li>
      </ol>
      <p className="fs-note__sign">Hiçbir şeye bağlamaz; sadece tanışırız.</p>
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
            <p className="fs-kicker">Dil ve konuşma terapisti · Yatağan, Muğla</p>
            <h1 className="fs-display" id="giris-b">
              Çocuğunuzun konuşmasıyla ilgili içinize bir soru düştüyse,{" "}
              <span className="fs-wave">
                birlikte bakalım.
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 7c12-5 22-5 33 0s22 5 33 0 22-5 33 0 22 5 33 0 22-5 33 0 21 4 31 1" />
                </svg>
              </span>
            </h1>
            <p className="fs-lead">
              Ben Dkt. Feyza Şahan. 2 yaşından itibaren çocuklarla ve yetişkinlerle online çalışıyorum;
              seanslarımızda kukla, oyun ve ekranda birlikte kullandığımız materyaller var. İlk görüşmemizde
              siz anlatın, ben dinleyeyim ve ne yapabileceğimizi açıkça söyleyeyim.
            </p>
            <div className="fs-hero__cta">
              <Buton href="/iletisim" ikon="ok">Ön görüşme için yazın</Buton>
              <Buton href={waLink()} tur="cizgi" ikonOnce="wa" yeniSekme>WhatsApp&apos;tan yaz</Buton>
            </div>
            <ul className="fs-hero__meta" aria-label="Kısaca">
              <li>Hacettepe DKT mezunu</li>
              <li>Çocuk (2+) ve yetişkin</li>
              <li>Türkiye geneli online</li>
            </ul>
          </div>
          <div className="fs-hero__aside">
            {foto && (
              <Fotograf
                src={foto}
                alt="Dkt. Feyza Şahan, iki elinde birer el kuklasıyla gülümsüyor"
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
      etiket="Çalışma alanları"
      baslik="Neler üzerinde çalışıyoruz?"
      giris="Her alanda önce değerlendiriyor, sonra çocuğa ya da size özel bir plan kuruyorum. Hazır bir paket yok."
    >
      <AlanKartlari />
      <p className="fs-tumu fs-rv">
        <Link href="/calisma-alanlari">Tüm çalışma alanlarını ve nasıl çalıştığımı görün</Link>
      </p>
    </Bolum>
  );
}

/* ───────── Sık duyulan endişeler (kimler için) ───────── */
export function TanidikSorular() {
  return (
    <Bolum
      id="kimler"
      no="02"
      etiket="Kimler için"
      baslik="En sık duyduğum endişeler"
      giris="Ailelerin ve yetişkinlerin ön görüşmeye en çok getirdiği sorular bunlar. Biri size tanıdık geliyorsa ön görüşmede konuşabiliriz."
    >
      <ul className="fs-concerns">
        {site.endiseler.map((v) => (
          <li key={v.no} className="fs-concern fs-rv">
            <span className="fs-concern__alan">{v.alan}</span>
            <p className="fs-concern__soru">{v.soru}</p>
            <Link className="fs-concern__git" href={`/calisma-alanlari/${v.slug}`}>
              {v.alan} hakkında
              <Ikon ad="ok" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="fs-after fs-rv">
        <strong>Emin olmanız gerekmiyor. </strong>
        Bir şeylerin yolunda gitmediğini hissetmeniz yeterli; ön görüşme tam olarak bunun için var.
      </p>
    </Bolum>
  );
}

/* ───────── Süreç ───────── */
export function Surec({ no = "03", etiket = "Süreç" }: { no?: string; etiket?: string }) {
  return (
    <Bolum
      id="surec"
      no={no}
      etiket={etiket}
      zemin="koyu"
      baslik="İlk mesajdan sonra neler oluyor?"
      giris="Dört adım. İlki kısa bir tanışma ve sizi hiçbir şeye bağlamıyor."
    >
      <ol className="fs-steps">
        {site.adimlar.map((a, i) => (
          <li key={a.ad} className={cx("fs-step fs-rv", i === 0 && "fs-step--ilk")}>
            <span className="fs-step__dot" aria-hidden="true">{i + 1}</span>
            <div className="fs-step__body">
              <span className="fs-step__time"><Ikon ad="saat" />{a.sure}</span>
              <h3 className="fs-h3">{a.ad}</h3>
              <p className="fs-p">{a.acik}</p>
            </div>
          </li>
        ))}
      </ol>
    </Bolum>
  );
}

/* ───────── Online seans ───────── */
function SeansCizimi() {
  return (
    <figure>
      <svg
        className="fs-sketch"
        viewBox="0 0 480 306"
        role="img"
        aria-label="Online seans çizimi: ekranın solunda birlikte bakılan 'balon' kartı, sağda terapistin kuklası ve evdeki çocuğun görüntüsü."
      >
        <rect className="l" x={40} y={24} width={400} height={262} rx={14} />
        <rect className="ekran" x={54} y={38} width={372} height={234} rx={6} />
        <rect className="kagit" x={66} y={52} width={226} height={206} rx={6} />
        <ellipse className="nar" cx={179} cy={112} rx={34} ry={40} />
        <path className="nar" d="M174 151h10l-5 7z" />
        <path d="M179 158c-9 13 9 20 0 34" fill="none" stroke="var(--murekkep)" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M163 95c4-8 10-12 16-12" fill="none" stroke="var(--kagit)" strokeWidth={3} strokeLinecap="round" opacity={0.55} />
        <text x={179} y={236} textAnchor="middle" fontSize={28}>ba·lon</text>
        <rect x={304} y={52} width={110} height={100} rx={6} fill="var(--nar-acik)" />
        <path className="nar" d="M330 152V102c0-18 16-28 34-25 17 3 26 15 23 29l-13 5 14 7c-2 12-12 18-22 17v17z" />
        <circle className="kagit" cx={351} cy={95} r={5} />
        <circle className="ink" cx={352} cy={96} r={2.4} />
        <circle className="kagit" cx={368} cy={92} r={5} />
        <circle className="ink" cx={369} cy={93} r={2.4} />
        <rect className="zeytin" x={304} y={158} width={110} height={100} rx={6} />
        <circle cx={359} cy={200} r={16} fill="var(--zeytin)" />
        <path d="M327 258c2-22 15-34 32-34s30 12 32 34z" fill="var(--zeytin)" />
        <path className="l" d="M20 286h440l-14 16H34z" />
      </svg>
      <figcaption>
        <span>Ortak ekran: o seçer, ben sorarım.</span>
        <span>Kukla bende, çocuk kendi evinde.</span>
      </figcaption>
    </figure>
  );
}

export function OnlineSeans() {
  return (
    <section id="online" className="fs-sec fs-sec--gece" aria-labelledby="online-b">
      <div className="fs-wrap">
        <div className="fs-online">
          <div className="fs-online__head fs-rv" style={{ display: "grid", gap: "var(--s-4)" }}>
            <p className="fs-kicker">
              <span className="fs-num" style={{ color: "inherit" }}>04</span>
              Online terapi
            </p>
            <h2 className="fs-h2" id="online-b">Online seans nasıl geçiyor?</h2>
            <p className="fs-online__answer">
              Bunu merak etmeniz çok doğal. Ekranın iki yanında <em>neler olduğunu</em> anlatayım.
            </p>
          </div>
          <div className="fs-online__fig fs-rv">
            <SeansCizimi />
          </div>
          <div className="fs-online__body" style={{ display: "grid", gap: "var(--s-6)" }}>
            <ol className="fs-points">
              {site.online.map((o, i) => (
                <li key={o.ad} className="fs-point fs-rv">
                  <span className="fs-num" aria-hidden="true">0{i + 1}</span>
                  <h3 className="fs-h3">{o.ad}</h3>
                  <p className="fs-p">{o.acik}</p>
                </li>
              ))}
            </ol>
            <p className="fs-online__tech fs-rv">
              <Ikon ad="laptop" />
              <span>
                Gerekenler: kameralı bir bilgisayar ya da tablet, stabil internet ve sessiz bir köşe. Telefon da
                olur; ekran büyüdükçe çocuğun katılımı kolaylaşır.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Hakkımda ───────── */
export function Hakkimda() {
  return (
    <Bolum id="hakkimda" no="05" etiket="Hakkımda" baslik="Ben Feyza.">
      <div className="fs-about">
        <div className="fs-portrait fs-rv">
          <Fotograf
            src={site.foto}
            alt="Dkt. Feyza Şahan'ın portresi"
            ton="dogal"
            egik={false}
            oran="1 / 1"
            odak="50% 22%"
            sizes="(min-width: 1024px) 360px, 140px"
          />
          <p className="fs-portrait__cap">
            <span className="fs-portrait__ipa">Dkt. Feyza Şahan</span>
            Dil ve konuşma terapisti · Yatağan, Muğla
          </p>
        </div>
        <div className="fs-about__text fs-rv">
          <p className="fs-p">
            Hacettepe Üniversitesi&apos;nde dil ve konuşma terapisi okudum; şimdi Kapadokya Üniversitesi&apos;nde yüksek
            lisansıma devam ediyorum. Muğla&apos;nın Yatağan ilçesinde yaşıyorum. Yatağan&apos;dan, Muğla&apos;nın diğer
            ilçelerinden ve Türkiye&apos;nin dört bir yanından ailelerle online çalışıyorum.
          </p>
          <p className="fs-p">
            Seanslarımın ortak noktası oyun: kuklalar, kartlar, ekranda birlikte çizdiğimiz resimler. Çocuk eğlendiğini
            sanırken biz hedefe çalışıyoruz. Yetişkinlerle ise daha çok sohbet ediyor, gündelik hayatta zorlandığınız
            anları birlikte seansa taşıyoruz.
          </p>
          <blockquote className="fs-pull">
            Konuşma zorlamayla değil, kendini güvende ve anlaşılmış hissedince açılır.
          </blockquote>
          <ol className="fs-edu" aria-label="Eğitim">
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
          <p className="fs-small">Diplomamı ve belgelerimi ön görüşmede ya da isterseniz öncesinde paylaşırım.</p>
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
            <Isaret ton="ters" boyut={44} />
            <span className="fs-logo__ad">{site.ad}</span>
            <p>Dil ve konuşma terapisti. Yatağan, Muğla merkezli; Türkiye&apos;nin her yerine online seanslar.</p>
          </div>
          <div>
            <h3>Ulaşın</h3>
            <ul>
              <li><a href={site.telefonHref}>{site.telefon}</a></li>
              <li><a href={`mailto:${site.eposta}`}>{site.eposta}</a></li>
              <li><a href={site.instagramHref} target="_blank" rel="noopener">Instagram · {site.instagram}</a></li>
            </ul>
          </div>
          <div>
            <h3>Çalışma saatleri</h3>
            <dl className="fs-hours">
              {site.saatler.map(([gun, saat]) => (
                <div key={gun}>
                  <dt>{gun}</dt>
                  <dd>{saat}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="fs-footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.ad} · Son güncelleme: {site.sonGuncelleme} · Site sorumlusu: {site.ad},{" "}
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
            Ön görüşme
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
            <span>Yatağan, Muğla merkezli · Türkiye geneli online</span>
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
    { ikon: "telefon" as const, ad: "Telefon", deger: site.telefon, acik: "Çalışma saatlerim içinde arayabilirsiniz. Seanstaysam dönüş yaparım.", href: site.telefonHref, eylem: "Ara", tur: "cizgi" as const },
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
            <h3 className="fs-kanal-bilgi__baslik">Çalışma saatleri</h3>
            {site.saatler.map(([gun, saat]) => (
              <p key={gun} className="fs-kanal-bilgi__saat">
                {gun} <b>{saat}</b>
              </p>
            ))}
            <p className="fs-kanal-bilgi__metin">Seanstaysam mesajınıza ilk boş anımda dönerim.</p>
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
