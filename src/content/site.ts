// Sitedeki tüm metinler ve iletişim bilgileri tek yerde.
// Metinler eski siteden (eski-main) alındı; yalnızca sağlık tanıtım yönetmeliğine
// aykırı ifadeler (ücretsiz, sonuç vaadi, karşılaştırma, ücret bilgisi) çıkarıldı.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dktfeyzasahan.com",
  ad: "DKT Feyza Şahan",
  kisaAd: "Feyza Şahan",
  unvan: "Dil ve Konuşma Terapisti",
  whatsapp: "905051245933",
  whatsappMesaj: "Merhaba Feyza Hanım, terapi süreci hakkında bilgi almak istiyorum.",
  telefon: "+90 505 124 59 33",
  telefonHref: "tel:+905051245933",
  eposta: "dktfeyzasahan@gmail.com",
  instagram: "@mugla.dilkonusma",
  instagramHref: "https://www.instagram.com/mugla.dilkonusma/",
  konum: "Muğla",
  // Yönetmelik m.5/1-ı: sitede son güncelleme tarihi ve site sorumlusunun iletişim bilgisi bulunmalı.
  sonGuncelleme: "15 Aralık 2026",
  saatler: [
    ["Her gün", "09.00 – 20.00"],
  ] as const,
  foto: "/feyza-sahan.jpeg" as string | null,
  nav: [
    ["/", "Ana sayfa"],
    ["/calisma-alanlari", "Çalışma alanları"],
    ["/#surec", "Nasıl çalışıyorum?"],
    ["/#kimler-icin", "Kimler için?"],
    ["/#hakkimda", "Hakkımda"],
    ["/#sss", "SSS"],
  ] as const,
  adimlar: [
    {
      ad: "Ön görüşme",
      acik: "Yüz yüze ya da online kısa bir görüşmeyle sizi ve yaşadığınız iletişim zorluklarını dinliyor, ihtiyaçlarınızı birlikte değerlendiriyoruz.",
    },
    {
      ad: "Değerlendirme ve terapi planı",
      acik: "Gerekli değerlendirmelerin ardından, bireye özel ve bilimsel temelli bir terapi planı oluşturuyorum.",
    },
    {
      ad: "Terapi süreci",
      acik: "Belirlenen plan doğrultusunda, yüz yüze ya da online seanslarla terapi sürecine başlıyoruz. Aile bilgilendirmeleri ve ev destekleriyle süreci birlikte takip ediyoruz.",
    },
  ],
  kimlerIcin: {
    baslik: "İletişimin yaşı yoktur",
    aciklama:
      "Terapi; ilk kelimelerini bekleyen bir çocuktan, sosyal hayata hazırlanan bir gence ya da yaşam kalitesini korumak isteyen bir yetişkine kadar herkes için aynı bilimsel titizlikle uygulanır.",
    kapanis: "Her yaşta yanınızdayım.",
    donemler: [
      {
        ad: "Çocukluk dönemi",
        rozet: "Gelişim odaklı",
        acik: "2-12 yaş arası çocuklarda oyun temelli, merak uyandıran ve eğlenceli seanslarla dil gelişimini destekliyorum.",
      },
      {
        ad: "Gençlik ve ergenlik",
        rozet: "Özgüven odaklı",
        acik: "Sosyal çevre ve okul hayatında kendini daha özgüvenli ifade etmek isteyen gençlerle güncel yaklaşımlarla çalışıyorum.",
      },
      {
        ad: "Yetişkinlik dönemi",
        rozet: "İletişim odaklı",
        acik: "Kekemelikten nörolojik rehabilitasyona kadar, günlük ve iş hayatında iletişimi güçlendirmeyi hedefliyorum.",
      },
    ],
  },
  egitim: [
    { yil: "2026 –", okul: "Kapadokya Üniversitesi", bolum: "Dil ve Konuşma Terapisi (Yüksek Lisans) · devam ediyor", suruyor: true },
    { yil: "2021 – 2025", okul: "Hacettepe Üniversitesi", bolum: "Dil ve Konuşma Terapisi (Lisans)", suruyor: false },
  ],
  sss: [
    {
      s: "Seanslar yüz yüze mi, online mı?",
      c: "İkisi de mümkün. Muğla'da yüz yüze, Türkiye'nin her yerinden online seanslar planlıyorum. Hangisinin size daha uygun olduğuna ön görüşmede birlikte karar veriyoruz.",
    },
    {
      s: "Online terapi nasıl yapılır?",
      c: "Online seanslar görüntülü görüşme üzerinden yapılır. Danışan, belirlenen gün ve saatte kendi ortamından seansa katılır. Seanslar etkileşimli materyaller ve oyunlarla desteklenir.",
    },
    {
      s: "Hangi yaş gruplarıyla çalışıyorsunuz?",
      c: "Hem çocuklarla (2 yaş ve üzeri) hem de yetişkinlerle çalışıyorum. Her yaş grubuna özel terapi programları ve materyaller hazırlıyorum. Erken çocukluk döneminden yetişkinliğe kadar tüm yaş gruplarında dil ve konuşma bozukluklarına yönelik destek veriyorum.",
    },
    {
      s: "Bir seans ne kadar sürer?",
      c: "Standart terapi seansları 40 dakika sürmektedir. Danışanın yaşı ve ihtiyaçlarına göre seans süreleri özelleştirilebilir. İlk değerlendirme seansı genellikle 60 dakika olarak planlanır.",
    },
    {
      s: "Ne kadar sürede ilerleme görülür?",
      c: "İlerleme süresi, danışanın yaşına, bozukluğun türüne ve şiddetine göre değişiklik gösterir. Her danışanın süreci kendine özgüdür; düzenli değerlendirmelerle ilerleme takip edilir.",
    },
    {
      s: "Ailenin terapi sürecine katılımı gerekli mi?",
      c: "Özellikle çocuk danışanlarda ailenin sürece aktif katılımı çok önemlidir. Seanslar sonunda ailelere ev ödevleri ve aktiviteler önerilir. Aile desteği, terapi sürecinin önemli bir parçasıdır.",
    },
    {
      s: "Online terapi yüz yüze terapiden farklı mı?",
      c: "Online seanslar da yüz yüze seanslar gibi planlı ve yapılandırılmış biçimde yürütülür; fark, seansın görüntülü görüşmeyle yapılmasıdır. Kendi ortamında olmak bazı çocuklara rahatlık sağlar. Hangi yolun uygun olduğunu ön görüşmede birlikte değerlendiriyoruz.",
    },
    {
      s: "Online seanslar için neler gerekir?",
      c: "Sağlam bir internet bağlantısı, kamera ve mikrofonlu bir bilgisayar, tablet veya akıllı telefon yeterlidir. Seanslar için kullanılacak platform hakkında önceden bilgi verilir ve gerekirse teknik destek sağlanır.",
    },
  ],
};

export function waLink(mesaj?: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mesaj || site.whatsappMesaj)}`;
}
