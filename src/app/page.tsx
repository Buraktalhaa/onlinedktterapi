import { site } from "@/content/site";
import { alanlar } from "@/content/alanlar";
import {
  Altbilgi,
  CalismaAlanlari,
  Giris,
  Hakkimda,
  OnGorusmeCagri,
  Surec,
  KimlerIcin,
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
  address: { "@type": "PostalAddress", addressRegion: "Muğla", addressCountry: "TR" },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Muğla" },
    { "@type": "Country", name: "Türkiye" },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "20:00" },
  ],
  knowsAbout: alanlar.map((a) => a.ad),
  sameAs: [site.instagramHref],
  founder: {
    "@type": "Person",
    name: site.kisaAd,
    honorificPrefix: "DKT",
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
      <UstCubuk />
      <main id="icerik">
        <Giris />
        <CalismaAlanlari />
        <Surec />
        <KimlerIcin />
        <Hakkimda />
        <SSS />
        <OnGorusmeCagri
          id="iletisim"
          no="06"
          baslik="Terapi için ilk adımı atın"
          giris="Ön görüşme için WhatsApp'tan, telefonla ya da e-postayla yazın; size çalışma saatlerim içinde dönüş yapayım."
        />
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </div>
  );
}
