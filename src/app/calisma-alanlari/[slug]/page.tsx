import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { alanBul, alanlar } from "@/content/alanlar";
import { site } from "@/content/site";
import { Altbilgi, OnGorusmeCagri, SayfaBasi, WhatsAppButonu } from "@/components/sections";
import { UstCubuk } from "@/components/interactive";
import { AlanCizimi, AlanEtiketleri } from "@/components/alanlar";
import { Bolum, Ikon } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return alanlar.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const alan = alanBul((await params).slug);
  if (!alan) return {};
  return {
    title: alan.ad,
    description: alan.aciklama,
    alternates: { canonical: `/calisma-alanlari/${alan.slug}` },
  };
}

export default async function Page({ params }: Props) {
  const alan = alanBul((await params).slug);
  if (!alan) notFound();
  const [ilkGiris, ...digerGiris] = alan.giris;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana sayfa", item: site.url },
      { "@type": "ListItem", position: 2, name: "Çalışma alanları", item: `${site.url}/calisma-alanlari` },
      { "@type": "ListItem", position: 3, name: alan.ad, item: `${site.url}/calisma-alanlari/${alan.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <a className="fs-skip" href="#icerik">İçeriğe geç</a>
      <UstCubuk />
      <main id="icerik">
        <SayfaBasi
          yol={[{ href: "/", ad: "Ana sayfa" }, { href: "/calisma-alanlari", ad: "Çalışma alanları" }, { ad: alan.ad }]}
          kicker={`Çalışma alanı ${alan.no}`}
          baslik={alan.ad}
          giris={ilkGiris}
          yan={<AlanCizimi alan={alan} className="fs-alan-cizim--buyuk" />}
        >
          {digerGiris.map((p) => <p key={p} className="fs-p">{p}</p>)}
          <AlanEtiketleri alan={alan} />
        </SayfaBasi>

        <Bolum id="isaretler" no="01" etiket="Ne zaman?" baslik={alan.isaretBaslik}>
          <ul className="fs-isaretler fs-rv">
            {alan.isaretler.map((m) => <li key={m}>{m}</li>)}
          </ul>
          <p className="fs-small fs-rv">
            Bu liste tanı koymak için değil, fikir vermek için. Hiçbiri tam uymasa da içinize bir soru düştüyse yazın.
          </p>
        </Bolum>

        <Bolum id="seanslar" no="02" etiket="Seanslar" zemin="koyu" baslik="Seanslarda neler yapıyoruz?">
          <ol className="fs-yontem fs-rv">
            {alan.calisma.map((c) => <li key={c}><p>{c}</p></li>)}
          </ol>
          {alan.not && <p className="fs-notkutu fs-rv">{alan.not}</p>}
        </Bolum>

        <OnGorusmeCagri
          gece
          no="03"
          baslik="Bu size tanıdık geldiyse"
          giris="Emin olmanız gerekmiyor. İlk görüşmemiz ücretsiz: siz anlatın, ben dinleyeyim ve ne yapabileceğimizi açıkça söyleyeyim."
        />

        <Bolum id="diger" no="04" etiket="Diğer alanlar" baslik="Diğer çalışma alanları">
          <nav className="fs-diger fs-rv" aria-label="Diğer çalışma alanları">
            {alanlar.filter((a) => a.slug !== alan.slug).map((a) => (
              <Link key={a.slug} href={`/calisma-alanlari/${a.slug}`}>
                <span className="fs-num">{a.no}</span>
                <span>{a.ad}</span>
                <Ikon ad="ok" />
              </Link>
            ))}
          </nav>
        </Bolum>
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </>
  );
}
