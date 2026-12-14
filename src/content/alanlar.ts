// Çalışma alanları: ana sayfadaki kısa özet ve /calisma-alanlari/[slug] detay sayfası.
// Adlar ve kısa açıklamalar eski siteden; detay metinleri tanı koymayan, sonuç vaat etmeyen dilde.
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
    ad: "Gecikmiş Dil ve Konuşma",
    kim: ["Çocuk"],
    ozet: "Konuşmaya başlamada gecikme yaşayan çocuklarda dil becerilerini destekleyici oyun temelli süreçler.",
    aciklama: "Konuşmaya geç başlayan ya da cümle kurmakta zorlanan çocuklar için yüz yüze ve online dil ve konuşma terapisi. DKT Feyza Şahan, Muğla.",
    giris: [
      "Her çocuğun dil gelişimi kendi hızında ilerler. Ancak bazı çocuklarda kelimeler beklenenden geç gelir ya da sayıca az kalır.",
      "Bu dönemde değerlendirme yapılması önemlidir. Bir endişeniz varsa beklemek yerine değerlendirme için başvurmanızı öneririm.",
    ],
    isaretBaslik: "Hangi durumlarda destek alınabilir?",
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
    ad: "Artikülasyon ve Fonolojik Bozukluklar",
    kim: ["Çocuk", "Yetişkin"],
    ozet: "Seslerin doğru üretilmesi ve ses sistemindeki bozukluklara yönelik kanıta dayalı değerlendirme ve terapi.",
    aciklama: "Sesleri atlama, değiştirme ya da farklı çıkarma güçlükleri için çocuk ve yetişkinlere yüz yüze ve online konuşma terapisi. DKT Feyza Şahan.",
    giris: [
      "Bazı sesleri doğru çıkarmak zaman alır ve birçok ses hatası yaşla birlikte kendiliğinden düzelir.",
      "Ancak çocuğun yaşına göre beklenmeyen hatalar sürüyorsa ya da konuşması çevresi tarafından zor anlaşılıyorsa değerlendirme yapılması önerilir. Yıllardır belirli sesleri farklı çıkaran yetişkinler de terapiden destek alabilir.",
    ],
    isaretBaslik: "Hangi durumlarda destek alınabilir?",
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
    ad: "Akıcılık Bozuklukları (Kekemelik)",
    kim: ["Çocuk", "Yetişkin"],
    ozet: "Kekemelik ve hızlı bozuk konuşma gibi akıcılık sorunlarına yönelik güncel terapi yaklaşımları.",
    aciklama: "Çocuklarda ve yetişkinlerde kekemelik ve akıcılık bozuklukları için yüz yüze ve online terapi. DKT Feyza Şahan, Muğla.",
    giris: [
      "Kekemelik, konuşmanın akışında tekrarlar, uzatmalar ya da takılmalar olarak görülür; çoğu zaman konuşma kaygısı ve kaçınma davranışları da buna eşlik eder.",
      "Terapide amaç yalnızca akıcılığı desteklemek değil; kişinin konuşmaktan çekinmemesi ve söylemek istediğini rahatça ifade edebilmesidir.",
    ],
    isaretBaslik: "Hangi durumlarda destek alınabilir?",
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
    ad: "Otizm Spektrum Bozukluğu",
    kim: ["Çocuk"],
    ozet: "Otizm spektrumundaki bireylerde sosyal etkileşim ve iletişim becerilerinin oyun yoluyla desteklenmesi.",
    aciklama: "Otizm spektrumundaki çocuklar için yüz yüze ve online iletişim ve dil terapisi; ortak dikkat, etkileşim ve aile rehberliği. DKT Feyza Şahan.",
    giris: [
      "Otizm spektrumundaki her çocuğun iletişimi farklıdır. Terapide çocuğun zaten kullandığı iletişim yollarından yola çıkılır ve bu beceriler oyun içinde güçlendirilir.",
    ],
    isaretBaslik: "Hangi durumlarda destek alınabilir?",
    isaretler: [
      "Göz teması kurma, bir şeyi işaret etme ya da adı söylendiğinde dönme az.",
      "Konuşuyor ama karşılıklı sohbeti sürdürmekte zorlanıyor.",
      "Duyduğu kelimeleri ya da cümleleri tekrar ediyor.",
      "İsteğini anlatamadığında yoğun huzursuzluk yaşıyor.",
      "Otizm tanısı almış ve iletişim desteğine ihtiyaç duyuyor.",
    ],
    calisma: [
      "Çocuğunuzun ilgi alanlarından yola çıkarak ortak dikkat ve karşılıklı etkileşim fırsatları yaratıyorum.",
      "Gerektiğinde resimli kartlar gibi destekleyici iletişim yollarını da sürece katıyoruz.",
      "Evde, çocuğunuzun iletişim girişimlerini fark edip yanıtlamanızı kolaylaştıran yöntemler gösteriyorum.",
    ],
    not: "Tanı, hekim tarafından konur; terapide iletişim ve dil becerileri üzerinde çalışılır. Tanı süreci devam ederken de başvurabilirsiniz.",
  },
  {
    slug: "aile-danismanligi-ve-ev-programlari",
    no: "05",
    ad: "Aile Danışmanlığı ve Ev Programları",
    kim: ["Aile"],
    ozet: "Terapi sürecinin evde desteklenmesi için ailelere yönelik kapsamlı rehberlik ve eğitim süreçleri.",
    aciklama: "Dil ve konuşma gelişimi için aile danışmanlığı ve kişiye özel ev programları. Muğla'da yüz yüze, Türkiye geneli online. DKT Feyza Şahan.",
    giris: [
      "Seanslar kadar, seanslar arasındaki günlerde evde yapılanlar da önemlidir. Bu yüzden aileleri terapi sürecinin bir parçası olarak görüyorum.",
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
  {
    slug: "afazi-ve-norojenik-bozukluklar",
    no: "06",
    ad: "Afazi ve Nörojenik Bozukluklar",
    kim: ["Yetişkin"],
    ozet: "Beyin hasarı sonrası oluşan konuşma ve dil kayıplarında nörolojik temelli rehabilitasyon.",
    aciklama: "İnme ve beyin hasarı sonrası afazi ve nörojenik konuşma bozuklukları için yüz yüze ve online terapi. DKT Feyza Şahan, Muğla.",
    giris: [
      "İnme ya da beyin hasarından sonra kişi, ne demek istediğini bildiği hâlde kelimeleri bulmakta, konuşulanı anlamakta ya da okuyup yazmakta zorlanabilir.",
      "Terapi, iletişimi gündelik hayatta yeniden kurmaya odaklanır. Evden çıkmanın zor olduğu dönemlerde online seanslar, sürecin aksamadan devam etmesini kolaylaştırır.",
    ],
    isaretBaslik: "Hangi durumlarda destek alınabilir?",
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
];

export const alanBul = (slug: string) => alanlar.find((a) => a.slug === slug);
