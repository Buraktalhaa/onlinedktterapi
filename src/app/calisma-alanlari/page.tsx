import type { Metadata } from "next";
import { Altbilgi, SayfaBasi, WhatsAppButonu } from "@/components/sections";
import { UstCubuk } from "@/components/interactive";
import { AlanKartlari } from "@/components/alanlar";

export const metadata: Metadata = {
  title: "Çalışma alanları",
  description:
    "Gecikmiş konuşma, artikülasyon, kekemelik, otizm spektrumunda iletişim, afazi ve aile danışmanlığı. DKT Feyza Şahan ile çocuk ve yetişkinlere yüz yüze ve online dil ve konuşma terapisi.",
  alternates: { canonical: "/calisma-alanlari" },
};

export default function Page() {
  return (
    <>
      <UstCubuk />
      <main id="icerik">
        <SayfaBasi
          yol={[{ href: "/", ad: "Ana sayfa" }, { ad: "Çalışma alanları" }]}
          kicker="Çocuk ve yetişkin · yüz yüze ve online"
          baslik="Çalışma alanlarım"
          giris="Her yaş grubuna özel, bilimsel temelli ve etik değerlere bağlı terapi hizmetleri sunuyorum. Her alanda önce değerlendirme yapıyor, ardından kişiye özel bir terapi planı oluşturuyorum. Ayrıntılar için bir alan seçin."
        />
        <section className="fs-sec fs-sec--koyu" aria-label="Çalışma alanları">
          <div className="fs-wrap">
            <h2 className="fs-sr">Tüm çalışma alanları</h2>
            <AlanKartlari />
          </div>
        </section>
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </>
  );
}
