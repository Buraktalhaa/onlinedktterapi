// Sitedeki tüm metinler ve iletişim bilgileri tek yerde.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dktfeyzasahan.com",
  ad: "Dkt. Feyza Şahan",
  kisaAd: "Feyza Şahan",
  unvan: "Dil ve Konuşma Terapisti",
  whatsapp: "905051245933",
  whatsappMesaj: "Merhaba Feyza Hanım, ücretsiz ön görüşme hakkında bilgi almak istiyorum.",
  telefon: "+90 505 124 59 33",
  telefonHref: "tel:+905051245933",
  eposta: "dktfeyzasahan@gmail.com",
  instagram: "@mugla.dilkonusma",
  instagramHref: "https://www.instagram.com/mugla.dilkonusma/",
  konum: "Yatağan, Muğla",
  saatler: [
    ["Pazartesi – Cuma", "09.00 – 18.00"],
    ["Cumartesi", "09.00 – 14.00"],
    ["Pazar", "Kapalı"],
  ] as const,
  // Gerçek / profesyonel portre gelince bu dosyayı değiştirmek yeterli; çerçeve ve ton aynı kalır.
  foto: "/feyza-sahan-hero.jpeg" as string | null,
  nav: [
    ["/calisma-alanlari", "Çalışma alanları"],
    ["/#surec", "Süreç"],
    ["/#online", "Online terapi"],
    ["/#hakkimda", "Hakkımda"],
    ["/#sss", "S.S.S."],
  ] as const,
  endiseler: [
    { alan: "Gecikmiş konuşma", no: "01", slug: "gecikmis-dil-ve-konusma", soru: "Çocuğunuz 2 yaşını geçti ama hâlâ çok az kelime mi kullanıyor?" },
    { alan: "Konuşma sesleri", no: "02", slug: "artikulasyon-ve-fonolojik-bozukluklar", soru: "Bazı sesleri söyleyemiyor ya da başka seslerle mi değiştiriyor? ‘Araba’ yerine ‘ayaba’ gibi." },
    { alan: "Kekemelik", no: "03", slug: "kekemelik", soru: "Konuşurken takılıyor, söz almaktan ya da telefonla konuşmaktan kaçınıyor musunuz?" },
    { alan: "İnme sonrası", no: "05", slug: "afazi-ve-norojenik-bozukluklar", soru: "Bir yakınınız ne demek istediğini biliyor ama kelimeleri bulmakta zorlanıyor mu?" },
  ],
  adimlar: [
    { ad: "Ön görüşme", sure: "Ücretsiz", acik: "Telefonda ya da görüntülü, kısa bir tanışma. Sizi dinliyorum; terapiye gerçekten ihtiyaç olup olmadığını açıkça konuşuyoruz." },
    { ad: "Değerlendirme", sure: "60 dakika", acik: "Oyun ve yaşa uygun testlerle bugünkü durumu ayrıntılı inceliyorum. Sonuçları ve hedefleri sizinle birlikte belirliyoruz." },
    { ad: "Düzenli seanslar", sure: "40 dakika", acik: "Kukla, oyun ve ekranda birlikte kullandığımız materyallerle. Küçük çocuklarda siz de seansın içindesiniz." },
    { ad: "Takip", sure: "Belirli aralıklarla", acik: "İlerlemeyi birlikte gözden geçiriyor, ev programını yeni hedeflere göre güncelliyoruz." },
  ],
  online: [
    { ad: "Ekran, oyunun bittiği yer değil.", acik: "Kuklam ekranın bu tarafında, kartlar ve oyunlar ortak ekranda. Çocuğunuz seçiyor, gösteriyor, cevap veriyor; seyirci kalmıyor." },
    { ad: "Siz sürecin içindesiniz.", acik: "Seansta gördüğünüz yöntemleri haftanın geri kalanında evde sürdürüyorsunuz. Gelişimi asıl büyüten, seanslar arasındaki o günler." },
    { ad: "Yol yok, bekleme salonu yok.", acik: "Çocuğunuz kendi evinde, en rahat olduğu yerde. Yatağan'dan Kars'a, Edirne'den Hatay'a — mesafe fark etmiyor." },
  ],
  egitim: [
    { yil: "Devam ediyor", okul: "Kapadokya Üniversitesi", bolum: "Yüksek lisans — Dil ve Konuşma Terapisi", suruyor: true },
    { yil: "2021 – 2025", okul: "Hacettepe Üniversitesi", bolum: "Lisans — Dil ve Konuşma Terapisi", suruyor: false },
  ],
  sss: [
    { s: "Online terapi nasıl işliyor?", c: "Görüntülü görüşme üzerinden, sizin için uygun bir saatte buluşuyoruz. Ekranımı paylaşarak kartlar, oyunlar ve hikâyelerle çalışıyorum; kuklalarım da kamerada benimle. Seanstan önce ihtiyaç olursa evde hazır bulundurmanız gereken birkaç basit malzemeyi (oyuncak, kâğıt, kalem) size yazıyorum." },
    { s: "Seanslar ne kadar sürüyor?", c: "Düzenli seanslar 0 dakika. İlk değerlendirme daha kapsamlı olduğu için 60 dakika sürüyor. Çok küçük çocuklarda seansın içinde kısa molalar veriyoruz; bu da sürenin bir parçası." },
    { s: "İlk görüşme gerçekten ücretsiz mi?", c: "Evet. Ön görüşme ücretsizdir ve sizi hiçbir şeye bağlamaz. Amacı tanışmak, durumu dinlemek ve terapiye ihtiyaç olup olmadığını dürüstçe konuşmak. Gerek yoksa bunu da açıkça söylerim." },
    { s: "Seanslara aile olarak katılıyor muyuz?", c: "Küçük çocuklarda ebeveynin seansta olması çok değerli; hem çocuk kendini güvende hisseder, hem de siz yöntemleri yakından görürsünüz. Büyük çocuklarda ve yetişkinlerde katılımı birlikte, ihtiyaca göre belirliyoruz. Her seansın sonunda size birkaç dakika ayırıyorum." },
    { s: "Teknik olarak neye ihtiyacım var?", c: "Kameralı bir bilgisayar ya da tablet ve stabil bir internet bağlantısı yeterli. Telefonla da olur ama ekran büyüdükçe çocuğun katılımı kolaylaşır. Sessiz bir oda ve masada birkaç dakikalık hazırlık işimizi çok kolaylaştırır." },
    { s: "Ücretlendirme nasıl?", c: "Ücretleri ön görüşmede, önerdiğim seans sıklığıyla birlikte açıkça paylaşıyorum. Değerlendirme ve düzenli seanslar ayrı ücretlendirilir; sürpriz bir kalem çıkmaz." },
    { s: "Hangi yaştan itibaren çalışıyorsunuz?", c: "2 yaşından itibaren çocuklarla ve her yaştan yetişkinle çalışıyorum. Çocuğunuz 2 yaşından küçükse ve içinize bir soru düştüyse yine yazın; ne gözlemlemeniz gerektiğini birlikte konuşalım." },
  ],
};

export function waLink(mesaj?: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mesaj || site.whatsappMesaj)}`;
}
