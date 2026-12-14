// Çalışma alanları: ana sayfadaki kısa özet ve /calisma-alanlari/[slug] detay sayfası.
// Yazı dili: Feyza'nın ağzından, tanı koymayan, söz vermeyen, sakin.
export type Alan = {
  slug: string;
  no: string;
  ad: string;
  kim: string[];
  ozet: string;
  aciklama: string; // detay sayfasının meta açıklaması
  giris: string[];
  isaretBaslik: string;
  isaretler: string[];
  calisma: string[];
  not?: string;
};

export const alanlar: Alan[] = [
  {
    slug: "gecikmis-dil-ve-konusma",
    no: "01",
    ad: "Gecikmiş dil ve konuşma",
    kim: ["Çocuk"],
    ozet: "Yaşıtlarına göre az kelime kullanan ya da cümle kurmakta zorlanan çocuklar.",
    aciklama: "Geç konuşan, az kelime kullanan ya da cümle kurmakta zorlanan çocuklar için online dil ve konuşma terapisi. Dkt. Feyza Şahan, Yatağan / Muğla.",
    giris: [
      "Her çocuk kendi hızında konuşur. Ama bazı çocuklarda kelimeler beklenenden geç gelir ya da sayıca az kalır.",
      "Erken fark etmek çok şey kazandırır. Bu yüzden içinize bir soru düştüyse beklemek yerine bakmayı öneririm; gerek yoksa bunu da açıkça söylerim.",
    ],
    isaretBaslik: "Hangi durumlarda yazabilirsiniz?",
    isaretler: [
      "18 aylık olduğu hâlde hiç ya da çok az kelime kullanıyor.",
      "2 yaşını geçti ama iki kelimeyi bir araya getirmiyor (“anne gel”, “su ver” gibi).",
      "İsteklerini daha çok göstererek, çekiştirerek ya da ağlayarak anlatıyor.",
      "Söylediklerinizi anlıyor ama kendisi pek konuşmuyor.",
      "Cümleleri yaşıtlarına göre belirgin biçimde kısa.",
    ],
    calisma: [
      "Oyunun içinde, çocuğunuzun ilgisini çeken şeyler üzerinden kelime ve iletişim fırsatları yaratıyorum.",
      "Size yemek, banyo, oyun gibi günlük rutinlerde uygulayabileceğiniz basit yöntemler gösteriyorum.",
      "İlerlemeyi düzenli aralıklarla değerlendiriyor, hedefleri birlikte güncelliyoruz.",
    ],
  },
  {
    slug: "artikulasyon-ve-fonolojik-bozukluklar",
    no: "02",
    ad: "Artikülasyon ve fonolojik bozukluklar",
    kim: ["Çocuk", "Yetişkin"],
    ozet: "Sesleri atlamak, değiştirmek ya da farklı çıkarmak — ‘kedi’ yerine ‘tedi’ demek gibi.",
    aciklama: "Sesleri atlama, değiştirme ya da farklı çıkarma güçlükleri için çocuk ve yetişkinlere online konuşma terapisi. Dkt. Feyza Şahan.",
    giris: [
      "Bazı sesleri doğru çıkarmak zaman alır ve birçok ses hatası yaşla birlikte kendiliğinden düzelir.",
      "Ama yaşına göre beklenmeyen hatalar sürüyorsa ya da konuşması çevresi tarafından zor anlaşılıyorsa destek almak işe yarar. Aynı şey, yıllardır belirli sesleri farklı çıkaran yetişkinler için de geçerli.",
    ],
    isaretBaslik: "Hangi durumlarda yazabilirsiniz?",
    isaretler: [
      "Belirli sesleri sürekli başka seslerle değiştiriyor (“kedi” yerine “tedi”).",
      "Kelimelerdeki bazı sesleri ya da heceleri atlıyor.",
      "R, S, Ş gibi sesleri yaşıtlarından farklı çıkarıyor.",
      "Aile dışındaki kişiler söylediklerini anlamakta zorlanıyor.",
      "Konuşması yüzünden utanıyor ya da konuşmaktan kaçınıyor.",
    ],
    calisma: [
      "Önce hangi seslerin ve hangi örüntülerin etkilendiğini ayrıntılı olarak değerlendiriyorum.",
      "Sesi önce tek başına, sonra hecede, kelimede ve cümlede çalışıyoruz; kartlar ve oyunlarla.",
      "Yetişkinlerde gündelik konuşmaya taşınabilecek kısa ve düzenli alıştırmalar planlıyoruz.",
    ],
  },
  {
    slug: "kekemelik",
    no: "03",
    ad: "Kekemelik",
    kim: ["Çocuk", "Yetişkin"],
    ozet: "Takılma, uzatma ve blokların yanında, konuşmaya eşlik eden kaygı ve kaçınmalar.",
    aciklama: "Çocuklarda ve yetişkinlerde kekemelik için online terapi: akıcılık, takılma anları ve konuşma kaygısı. Dkt. Feyza Şahan, Muğla.",
    giris: [
      "Kekemelik konuşmanın akışında tekrarlar, uzatmalar ya da takılmalar olarak görünür. Çoğu zaman beraberinde kaygı ve kaçınma da getirir.",
      "Amacım yalnızca daha akıcı konuşmak değil; konuşmaktan çekinmemek, söylemek istediğinizi söyleyebilmek.",
    ],
    isaretBaslik: "Hangi durumlarda yazabilirsiniz?",
    isaretler: [
      "Ses ya da hece tekrarları oluyor (“b-b-bana”).",
      "Sesleri uzatıyor (“sssu”) ya da sesin hiç çıkmadığı bloklar yaşıyor.",
      "Konuşurken yüzde, gözlerde ya da bedende gerginlik oluyor.",
      "Bazı kelimeleri değiştiriyor; söz almaktan ya da telefonla konuşmaktan kaçınıyor.",
      "Çocuğunuz takılmalarını fark edip üzülüyor.",
    ],
    calisma: [
      "Küçük çocuklarda aileyle birlikte, evdeki konuşma ortamını rahatlatan yöntemlerle başlıyoruz.",
      "Okul çağındaki çocuklarla ve yetişkinlerle akıcılığı destekleyen teknikleri ve takılma anlarını daha rahat yönetmeyi çalışıyoruz.",
      "Kaygı ve kaçınmaları da konuşuyor, telefon ya da sınıfta söz almak gibi zor anları seansa taşıyoruz.",
    ],
  },
  {
    slug: "otizm-spektrumunda-iletisim",
    no: "04",
    ad: "Otizm spektrumunda iletişim",
    kim: ["Çocuk"],
    ozet: "Çocuğun kendi iletişim yolunu güçlendirmek: bakış, jest, oyun, kelime — hangisiyle başlıyorsa.",
    aciklama: "Otizm spektrumundaki çocuklar için online iletişim ve dil terapisi; ortak dikkat, etkileşim ve aile rehberliği. Dkt. Feyza Şahan.",
    giris: [
      "Otizm spektrumundaki her çocuğun iletişimi farklıdır. Amacım çocuğu bir kalıba sokmak değil; zaten kullandığı iletişim yollarını görmek ve onları güçlendirmek.",
    ],
    isaretBaslik: "Hangi durumlarda yazabilirsiniz?",
    isaretler: [
      "Göz teması, bir şeyi işaret etme ya da ismine dönme az.",
      "Konuşuyor ama karşılıklı sohbeti sürdürmekte zorlanıyor.",
      "Duyduğu kelimeleri ya da cümleleri tekrar ediyor.",
      "İsteğini anlatamadığında yoğun huzursuzluk yaşıyor.",
      "Otizm tanısı aldı ve iletişim desteğine ihtiyacı var.",
    ],
    calisma: [
      "Çocuğunuzun ilgi alanlarından yola çıkarak ortak dikkat ve karşılıklı etkileşim fırsatları yaratıyorum.",
      "Gerektiğinde resimli kartlar gibi destekleyici iletişim yollarını da sürece katıyoruz.",
      "Evde, çocuğunuzun iletişim girişimlerini fark edip yanıtlamanızı kolaylaştıran yöntemler gösteriyorum.",
    ],
    not: "Tanı koymak hekimin işidir; ben iletişim ve dil becerileri üzerinde çalışırım. Tanı süreci devam ediyorsa da yazabilirsiniz.",
  },
  {
    slug: "afazi-ve-norojenik-bozukluklar",
    no: "05",
    ad: "Afazi ve nörojenik bozukluklar",
    kim: ["Yetişkin"],
    ozet: "İnme ya da beyin hasarı sonrası anlama, konuşma, okuma ve yazmada güçlükler.",
    aciklama: "İnme ve beyin hasarı sonrası afazi ve nörojenik konuşma bozuklukları için evden online terapi. Dkt. Feyza Şahan, Yatağan / Muğla.",
    giris: [
      "İnmeden ya da beyin hasarından sonra kişi ne demek istediğini bildiği hâlde kelimeleri bulmakta, konuşulanı anlamakta ya da okuyup yazmakta zorlanabilir.",
      "Bu süreç hem kişinin kendisi hem de ailesi için yorucudur. Terapi, iletişimi gündelik hayatta yeniden kurmaya odaklanır. Online seanslar da evden çıkmanın zor olduğu dönemlerde süreci kesintisiz sürdürmeyi kolaylaştırır.",
    ],
    isaretBaslik: "Hangi durumlarda yazabilirsiniz?",
    isaretler: [
      "Ne demek istediğini biliyor ama kelimeyi bulamıyor.",
      "Kelimeleri karıştırıyor ya da yerine başka kelimeler kullanıyor.",
      "Uzun ya da hızlı konuşmaları takip etmekte zorlanıyor.",
      "Okuma ya da yazmada yeni ortaya çıkan güçlükler var.",
      "Konuşması belirsizleşti; sesi ya da konuşma hızı değişti.",
    ],
    calisma: [
      "Anlama, kelime bulma, okuma ve yazma becerilerini ayrıntılı değerlendirip önceliklere göre plan yapıyoruz.",
      "İsteklerini söylemek, telefonla konuşmak gibi gündelik hayatta en çok ihtiyaç duyulan durumlara odaklanıyoruz.",
      "Aileye, iletişimi kolaylaştıran konuşma yolları hakkında rehberlik ediyorum.",
    ],
  },
  {
    slug: "aile-danismanligi-ve-ev-programlari",
    no: "06",
    ad: "Aile danışmanlığı ve ev programları",
    kim: ["Aile"],
    ozet: "Seans dışındaki saatler için: günlük rutinin içine yerleşen, küçük ve uygulanabilir adımlar.",
    aciklama: "Dil ve konuşma gelişimi için aile danışmanlığı ve kişiye özel ev programları. Online, Türkiye geneli. Dkt. Feyza Şahan.",
    giris: [
      "Haftada bir seans önemli; ama asıl gelişim seanslar arasındaki günlerde olur. Bu yüzden aileleri sürecin bir parçası olarak görüyorum.",
    ],
    isaretBaslik: "Kimler için?",
    isaretler: [
      "Terapi sürecindeki çocukların aileleri.",
      "Çocuğunun konuşmasıyla ilgili endişesi olan ama nereden başlayacağını bilmeyen aileler.",
      "Evde neyi, nasıl yapacağını öğrenmek isteyen ebeveynler.",
    ],
    calisma: [
      "Çocuğunuza ve ev düzeninize uygun, kısa ve uygulanabilir bir ev programı hazırlıyorum.",
      "Yöntemleri seansta birlikte uyguluyor, nasıl gittiğini bir sonraki görüşmede konuşuyoruz.",
      "Sorularınız için seans sonlarında size ayrıca zaman ayırıyorum.",
    ],
  },
];

export const alanBul = (slug: string) => alanlar.find((a) => a.slug === slug);
