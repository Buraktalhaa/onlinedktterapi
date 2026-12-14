import type { Metadata } from "next";
import { Altbilgi, IletisimKanallari, NotKarti, SayfaBasi, Surec, WhatsAppButonu } from "@/components/sections";
import { UstCubuk } from "@/components/interactive";
import { Bolum } from "@/components/ui";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Dkt. Feyza Şahan ile ön görüşme için WhatsApp, telefon ya da e-postayla iletişime geçin. Yatağan / Muğla merkezli, Türkiye geneli online dil ve konuşma terapisi.",
  alternates: { canonical: "/iletisim" },
};

export default function Page() {
  return (
    <>
      <a className="fs-skip" href="#icerik">İçeriğe geç</a>
      <UstCubuk />
      <main id="icerik">
        <SayfaBasi
          yol={[{ href: "/", ad: "Ana sayfa" }, { ad: "İletişim" }]}
          kicker="Online · sizi hiçbir şeye bağlamaz"
          baslik="Ön görüşme için yazın"
          giris="WhatsApp'tan, telefonla ya da e-postayla ulaşın; size çalışma saatlerim içinde dönüş yapayım. Muğla'dan da, Türkiye'nin başka bir şehrinden de yazabilirsiniz."
          yan={<NotKarti />}
        />
        <Bolum
          id="kanallar"
          no="01"
          etiket="İletişim"
          baslik="Size en kolay gelen yoldan"
          giris="Adınız ve kısaca neyle ilgili yazdığınız yeterli. Gerisini ön görüşmede konuşuruz."
        >
          <IletisimKanallari />
        </Bolum>
        <Surec no="02" etiket="Sonrası" />
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </>
  );
}
