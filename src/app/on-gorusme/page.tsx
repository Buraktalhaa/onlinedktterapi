import type { Metadata } from "next";
import { Altbilgi, NotKarti, SayfaBasi, Surec, WhatsAppButonu } from "@/components/sections";
import { IletisimFormu, UstCubuk } from "@/components/interactive";
import { Bolum } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ücretsiz ön görüşme",
  description:
    "Dkt. Feyza Şahan ile ücretsiz online ön görüşme talep edin. Formu doldurun, sizi arayayım; dilerseniz WhatsApp'tan yazın. Yatağan / Muğla merkezli, Türkiye geneli.",
  alternates: { canonical: "/on-gorusme" },
};

export default function Page() {
  return (
    <>
      <a className="fs-skip" href="#icerik">İçeriğe geç</a>
      <UstCubuk />
      <main id="icerik">
        <SayfaBasi
          yol={[{ href: "/", ad: "Ana sayfa" }, { ad: "Ön görüşme" }]}
          kicker="Ücretsiz · online · sizi hiçbir şeye bağlamaz"
          baslik="Ücretsiz ön görüşme için yazın"
          giris="Formu doldurun, sizi çalışma saatlerim içinde arayayım. Hızlı olsun derseniz WhatsApp da olur. Muğla'dan da, Türkiye'nin başka bir şehrinden de yazabilirsiniz."
          yan={<NotKarti />}
        />
        <Bolum
          id="form"
          no="01"
          etiket="Form"
          baslik="Size nasıl ulaşayım?"
          giris="Adınız ve telefonunuz yeterli; gerisi isteğe bağlı. Ne kadar anlatırsanız ön görüşmeye o kadar hazırlıklı gelirim."
        >
          <IletisimFormu />
        </Bolum>
        <Surec no="02" etiket="Sonrası" />
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </>
  );
}
