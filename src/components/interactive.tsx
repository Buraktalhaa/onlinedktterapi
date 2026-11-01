"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, waLink } from "@/content/site";
import { gonderOnGorusme } from "@/app/actions";
import { Bolum, Buton, Ikon, Logo, cx } from "@/components/ui";

/* ───────── Üst çubuk ───────── */
export function UstCubuk() {
  const [acik, setAcik] = useState(false);
  return (
    <header className="fs-header">
      <div className="fs-wrap">
        <div className="fs-header__bar">
          <Logo href="/" />
          <nav className="fs-nav" aria-label="Ana menü">
            {site.nav.map(([href, ad]) => (
              <Link key={href} href={href}>{ad}</Link>
            ))}
          </nav>
          <Buton href="/on-gorusme" kucuk>Ön görüşme</Buton>
          <button className="fs-menu" type="button" aria-expanded={acik} aria-controls="fs-sheet" onClick={() => setAcik(!acik)}>
            <Ikon ad={acik ? "kapat" : "menu"} />
            <span className="fs-sr">{acik ? "Menüyü kapat" : "Menüyü aç"}</span>
          </button>
        </div>
        {acik && (
          <nav id="fs-sheet" className="fs-sheet" aria-label="Mobil menü">
            {[...site.nav, ["/on-gorusme", "Ön görüşme"] as const].map(([href, ad], i) => (
              <Link key={href} href={href} onClick={() => setAcik(false)}>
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

/* ───────── S.S.S. ───────── */
export function SSS() {
  const [acik, setAcik] = useState(0);
  return (
    <Bolum id="sss" no="06" etiket="Sık sorulanlar" zemin="koyu" baslik="Aklınızdaki sorular">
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
        Sorunuz burada yoksa <Link href="/on-gorusme">bana yazın</Link> — kısa da olsa yanıtlarım.
      </p>
    </Bolum>
  );
}

/* ───────── İletişim ───────── */
type Degerler = { ad: string; tel: string; eposta: string; kim: string; mesaj: string; kvkk: boolean; web: string };
type Durum = "bos" | "gonderiliyor" | "basarisiz" | "basarili";

export function IletisimFormu() {
  const [v, setV] = useState<Degerler>({ ad: "", tel: "", eposta: "", kim: "", mesaj: "", kvkk: false, web: "" });
  const [hata, setHata] = useState<Partial<Record<keyof Degerler, string>>>({});
  const [durum, setDurum] = useState<Durum>("bos");
  const formRef = useRef<HTMLFormElement>(null);
  const uyariRef = useRef<HTMLDivElement>(null);
  const mesgul = durum === "gonderiliyor";

  useEffect(() => {
    if (durum === "basarisiz") uyariRef.current?.focus();
  }, [durum]);

  const set = (k: keyof Degerler) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const t = e.target;
    setV((onceki) => ({ ...onceki, [k]: t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value }));
  };

  async function gonder(e: FormEvent) {
    e.preventDefault();
    if (mesgul) return;
    const hh: typeof hata = {};
    if (v.ad.trim().length < 2) hh.ad = "Adınızı ve soyadınızı yazın.";
    if (v.tel.replace(/\D/g, "").length < 10) hh.tel = "Size dönebilmem için telefon numaranızı yazın (ör. 0532 123 45 67).";
    if (v.eposta && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.eposta)) hh.eposta = "E-posta adresi eksik görünüyor.";
    if (!v.kvkk) hh.kvkk = "Devam etmek için aydınlatma metnini onaylamanız gerekiyor.";
    setHata(hh);
    const ilkHata = Object.keys(hh)[0];
    if (ilkHata) {
      formRef.current?.querySelector<HTMLElement>(`[name='${ilkHata}']`)?.focus();
      return;
    }
    setDurum("gonderiliyor");
    try {
      const sonuc = await gonderOnGorusme(v);
      setDurum(sonuc.ok ? "basarili" : "basarisiz");
    } catch {
      setDurum("basarisiz");
    }
  }

  function alan(ad: "ad" | "tel" | "eposta" | "mesaj", etiket: string, tip: string, ek: { istege?: boolean; yardim?: string; attrs?: Record<string, string> } = {}) {
    const id = `f-${ad}`;
    const ortak = {
      id,
      name: ad,
      className: "fs-input",
      value: v[ad],
      onChange: set(ad),
      "aria-invalid": hata[ad] ? true : undefined,
      "aria-describedby": hata[ad] ? `${id}-e` : ek.yardim ? `${id}-h` : undefined,
      ...ek.attrs,
    };
    return (
      <div className={cx("fs-field", hata[ad] && "is-err")}>
        <label className="fs-label" htmlFor={id}>
          {etiket}
          {ek.istege && <i> (isteğe bağlı)</i>}
        </label>
        {tip === "textarea" ? <textarea rows={5} {...ortak} /> : <input type={tip} {...ortak} />}
        {ek.yardim && !hata[ad] && <p className="fs-help" id={`${id}-h`}>{ek.yardim}</p>}
        {hata[ad] && <p className="fs-err" id={`${id}-e`}><Ikon ad="uyari" />{hata[ad]}</p>}
      </div>
    );
  }

  const basarili = (
    <div className="fs-done" role="status">
      <b><Ikon ad="tamam" />Mesajınız bana ulaştı.</b>
      <p className="fs-p">
        Teşekkür ederim. Sizi verdiğiniz numaradan, çalışma saatlerim içinde arayacağım. Beklemek istemezseniz
        WhatsApp&apos;tan da yazabilirsiniz.
      </p>
      <p className="fs-small">Pazartesi–Cuma 09.00–18.00 · Cumartesi 09.00–14.00</p>
    </div>
  );

  const form = (
    <form className="fs-form fs-rv" noValidate onSubmit={gonder} ref={formRef} aria-label="Ön görüşme formu" aria-busy={mesgul || undefined}>
      <fieldset className="fs-form__set" disabled={mesgul}>
        {alan("ad", "Ad soyad", "text", { attrs: { autoComplete: "name" } })}
        <div className="fs-form__row">
          {alan("tel", "Telefon", "tel", { attrs: { autoComplete: "tel", inputMode: "tel", placeholder: "05XX XXX XX XX" } })}
          {alan("eposta", "E-posta", "email", { istege: true, attrs: { autoComplete: "email" } })}
        </div>
        <fieldset className="fs-field">
          <legend className="fs-label" style={{ marginBottom: 8 }}>
            Kim için yazıyorsunuz? <i>(isteğe bağlı)</i>
          </legend>
          <div className="fs-who">
            {["Çocuğum", "Kendim", "Bir yakınım"].map((k) => (
              <label key={k}>
                <input type="radio" name="kim" value={k} checked={v.kim === k} onChange={set("kim")} />
                <span>{k}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {alan("mesaj", "Kısaca anlatır mısınız?", "textarea", {
          istege: true,
          yardim: "Örneğin: “Oğlum 2,5 yaşında, 10 kadar kelimesi var, söylediğimizi anlıyor.”",
        })}
        {/* Bal küpü: insanlar görmez, botlar doldurur */}
        <div className="fs-sr" aria-hidden="true">
          <label htmlFor="f-web">Web sitesi</label>
          <input id="f-web" name="web" tabIndex={-1} autoComplete="off" value={v.web} onChange={set("web")} />
        </div>
        <div className={cx("fs-field", hata.kvkk && "is-err")}>
          <label className="fs-consent">
            <input
              type="checkbox"
              name="kvkk"
              checked={v.kvkk}
              onChange={set("kvkk")}
              aria-invalid={hata.kvkk ? true : undefined}
              aria-describedby={hata.kvkk ? "f-kvkk-e" : undefined}
            />
            <span>
              <a href="/kvkk" target="_blank">KVKK Aydınlatma Metni</a>&apos;ni okudum; bilgilerimin yalnızca ön görüşme
              talebim için kullanılmasını onaylıyorum.
            </span>
          </label>
          {hata.kvkk && <p className="fs-err" id="f-kvkk-e"><Ikon ad="uyari" />{hata.kvkk}</p>}
        </div>
      </fieldset>
      {durum === "basarisiz" && (
        <div className="fs-fail" role="alert" tabIndex={-1} ref={uyariRef}>
          <b><Ikon ad="uyari" />Mesajınız gönderilemedi.</b>
          <p>
            Yazdıklarınız duruyor, kaybolmadı. Bağlantınızı kontrol edip tekrar deneyin ya da aynı mesajı
            WhatsApp&apos;tan gönderin.
          </p>
          <a href={waLink(site.whatsappMesaj + (v.mesaj ? " " + v.mesaj : ""))} target="_blank" rel="noopener">
            WhatsApp&apos;tan gönder
          </a>
        </div>
      )}
      <div className="fs-form__foot">
        <button className={cx("fs-btn fs-btn--ana fs-btn--tam", mesgul && "is-busy")} type="submit" disabled={mesgul}>
          {mesgul && <span className="fs-spin" aria-hidden="true" />}
          <span>{mesgul ? "Gönderiliyor…" : durum === "basarisiz" ? "Tekrar dene" : "Ön görüşme talebini gönder"}</span>
          {!mesgul && <Ikon ad="ok" />}
        </button>
        <p className="fs-help" aria-live="polite">
          {mesgul ? "Birkaç saniye sürebilir; sayfadan ayrılmayın." : "Bilgileriniz üçüncü kişilerle paylaşılmaz."}
        </p>
      </div>
    </form>
  );

  return (
    <div className="fs-contact">
      <div className="fs-contact__side fs-rv">
        <div className="fs-contact__alt">
          <p>
            <strong>Yazmak daha kolaysa: </strong>WhatsApp&apos;tan bir mesaj bırakın, uygun olduğum ilk anda dönerim.
          </p>
          <Buton href={waLink()} tur="wa" ikonOnce="wa" tam yeniSekme>WhatsApp&apos;tan yaz</Buton>
        </div>
        <ul className="fs-contact__list">
          <li><Ikon ad="telefon" /><a href={site.telefonHref}>{site.telefon}</a></li>
          <li><Ikon ad="eposta" /><a href={`mailto:${site.eposta}`}>{site.eposta}</a></li>
          <li><Ikon ad="instagram" /><a href={site.instagramHref} target="_blank" rel="noopener">{site.instagram}</a></li>
          <li><Ikon ad="konum" /><span>Yatağan, Muğla merkezli · seanslar Türkiye geneli online</span></li>
        </ul>
      </div>
      {durum === "basarili" ? basarili : form}
    </div>
  );
}

/* ───────── Görünme animasyonu ─────────
   .fs-js sınıfı <head> içindeki küçük betikle erkenden eklenir; burada yalnızca
   görünür olan .fs-rv öğelerine .is-in eklenir. */
export function Reveal({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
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
