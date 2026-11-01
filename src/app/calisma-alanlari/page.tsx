import type { Metadata } from "next";
import { Altbilgi, OnGorusmeCagri, SayfaBasi, WhatsAppButonu } from "@/components/sections";
import { UstCubuk } from "@/components/interactive";
import { AlanKartlari } from "@/components/alanlar";

export const metadata: Metadata = {
  title: "Çalışma alanları",
  description:
    "Gecikmiş konuşma, artikülasyon, kekemelik, otizm spektrumunda iletişim, afazi ve aile danışmanlığı. Dkt. Feyza Şahan ile çocuk ve yetişkinlere online dil ve konuşma terapisi.",
  alternates: { canonical: "/calisma-alanlari" },
};

export default function Page() {
  return (
    <>
      <a className="fs-skip" href="#icerik">İçeriğe geç</a>
      <UstCubuk />
      <main id="icerik">
        <SayfaBasi
          yol={[{ href: "/", ad: "Ana sayfa" }, { ad: "Çalışma alanları" }]}
          kicker="Çocuk (2+) ve yetişkin · online"
          baslik="Neler üzerinde çalışıyoruz?"
          giris="Her alanda önce değerlendiriyor, sonra çocuğa ya da size özel bir plan kuruyorum. Hazır bir paket yok. Bir alana tıklayarak hangi durumlarda yazabileceğinizi ve seanslarda neler yaptığımızı görebilirsiniz."
        />
        <section className="fs-sec fs-sec--koyu" aria-label="Çalışma alanları">
          <div className="fs-wrap">
            <AlanKartlari />
          </div>
        </section>
        <OnGorusmeCagri
          baslik="Hangisi olduğundan emin değil misiniz?"
          giris="Sorun değil. Ön görüşmede anlatın, birlikte bakalım; terapi gerekmiyorsa bunu da açıkça söylerim."
        />
      </main>
      <Altbilgi />
      <WhatsAppButonu />
    </>
  );
}
