import { site } from "@/content/site";
import { alanlar } from "@/content/alanlar";
import {
  Altbilgi,
  CalismaAlanlari,
  Giris,
  Hakkimda,
  OnGorusmeCagri,
  OnlineSeans,
  Surec,
  TanidikSorular,
  WhatsAppButonu,
} from "@/components/sections";
import { SSS, UstCubuk } from "@/components/interactive";

const isletmeSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.ad} — ${site.unvan}`,
  url: site.url,
  image: `${site.url}/opengraph-image.png`,
  telephone: "+905051245933",
  email: site.eposta,
  address: { "@type": "PostalAddress", addressLocality: "Yatağan", addressRegion: "Muğla", addressCountry: "TR" },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Muğla" },
    { "@type": "Country", name: "Türkiye" },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
  ],
  knowsAbout: alanlar.map((a) => a.ad),
  sameAs: [site.instagramHref],
  founder: {
    "@type": "Person",
    name: site.kisaAd,
    honorificPrefix: "Dkt.",
    jobTitle: site.unvan,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Hacettepe Üniversitesi" },
  },
};

const sssSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: site.sss.map((q) => ({
    "@type": "Question",
    name: q.s,
    acceptedAnswer: { "@type": "Answer", text: q.c },
  })),
};

export default function HomePage() {
  return (
    <div id="ust">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(isletmeSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sssSchema) }} />
      <a className="fs-skip" href="#icerik">İçeriğe geç</a>
      <UstCubuk />
      <main id="icerik">
        <Giris />
        <CalismaAlanlari />
        <TanidikSorular />
        <Surec />
        <OnlineSeans />
        <Hakkimda />
        <SSS />
        <OnGorusmeCagri
          id="iletisim"
          no="07"
          baslik="Ön görüşme için yazın"
          giris="WhatsApp'tan, telefonla ya da e-postayla ulaşın; size çalışma saatlerim içinde dönüş yapayım. Muğla'dan da, Türkiye'nin başka bir şehrinden de yazabilirsiniz."
        />
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </div>
  );
}
