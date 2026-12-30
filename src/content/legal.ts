// Yasal metinler: KVKK (6698, 7499 sayılı Kanun değişiklikleriyle) ve Aydınlatma Yükümlülüğü Tebliği'ne göre.
// Siteye form, çerez ya da ölçüm aracı eklenirse bu metinler de güncellenmelidir.
export type YasalMetin = {
  baslik: string;
  aciklama: string;
  guncelleme: string;
  giris: string;
  bolumler: { id: string; b: string; p?: string[]; l?: string[] }[];
};

const guncelleme = "26 Aralık 2026";

export const kvkk: YasalMetin = {
  baslik: "KVKK Aydınlatma Metni",
  aciklama:
    "DKT Feyza Şahan web sitesi üzerinden paylaşılan kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
  guncelleme,
  giris:
    "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) m.10 kapsamında, benimle WhatsApp, e-posta ya da telefonla iletişime geçtiğinizde kişisel verilerinizin nasıl işlendiğini açıklar. Web sitesinde form, çerez ya da ziyaretçi takip aracı yoktur.",
  bolumler: [
    {
      id: "veri-sorumlusu", b: "Veri sorumlusu",
      p: [
        "DKT Feyza Şahan — Dil ve Konuşma Terapisti, Muğla. İletişim: dktfeyzasahan@gmail.com",
      ],
    },
    {
      id: "hangi-verileri-isliyorum", b: "Hangi verileri işliyorum?",
      p: ["Benimle iletişime geçtiğinizde paylaştığınız bilgiler:"],
      l: [
        "Kimlik ve iletişim: ad soyad, telefon numarası, e-posta adresi, WhatsApp profil bilgileri",
        "Mesajlarınızda paylaştığınız bilgiler (kendiniz ya da çocuğunuzla ilgili konuşma/dil güçlüğü gibi sağlık bilgileri içerebilir)",
      ],
    },
    {
      id: "hangi-amacla", b: "Hangi amaçla?",
      p: [
        "Yalnızca ön görüşme talebinize dönüş yapmak ve sizinle iletişim kurmak için. Bu bilgiler pazarlama amacıyla kullanılmaz ve sizinle paylaşılan bilgiler dışında bir profil oluşturulmaz.",
        "İlk mesajınızda ayrıntılı sağlık bilgisi, rapor ya da teşhis paylaşmanıza gerek yoktur; bunları ön görüşmede konuşabiliriz.",
      ],
    },
    {
      id: "hukuki-sebep", b: "Hukuki sebep",
      p: [
        "Kimlik ve iletişim bilgileriniz, talebiniz üzerine bir sözleşmenin kurulmasıyla doğrudan ilgili olması (KVKK m.5/2-c) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatim (m.5/2-f) hukuki sebeplerine dayanılarak işlenir.",
        "Mesajlarınızda yer alabilecek sağlık bilgileri özel nitelikli kişisel veridir. Bu bilgiler, sır saklama yükümlülüğü altındaki bir sağlık meslek mensubu olarak tıbbi teşhis, tedavi ve bakım hizmetlerinin yürütülmesi ve planlanması amacıyla (m.6/3-e) işlenir; bu kapsamın dışında kalan bir işleme gerekirse ayrıca açık rızanız alınır.",
        "Veriler, ilk mesajınızı WhatsApp, e-posta ya da telefonla göndermenizle, yani otomatik olmayan yollarla toplanır.",
      ],
    },
    {
      id: "verileriniz-kimlerle-pay", b: "Verileriniz kimlerle paylaşılır?",
      p: [
        "Verileriniz üçüncü kişilere satılmaz, pazarlama için kullanılmaz ve kimseyle paylaşılmaz. Yalnızca yasal bir zorunluluk olduğunda yetkili kamu kurumlarına aktarılabilir.",
        "Benimle iletişim kurmak için seçtiğiniz aşağıdaki hizmetlerin sunucuları yurt dışında bulunabilir:",
      ],
      l: [
        "WhatsApp (Meta Platforms) — WhatsApp mesajları",
        "Google (Gmail) — e-posta yazışmaları",
        "Online seanslarda kullanılan görüntülü görüşme uygulaması (ör. Google Meet, Zoom ya da WhatsApp görüntülü arama) — uygulama her danışanla birlikte belirlenir",
      ],
    },
    {
      id: "yurt-disina-aktarim", b: "Yurt dışına aktarım",
      p: [
        "WhatsApp ya da e-postayla yazdığınızda mesajınız bu hizmetlerin yurt dışındaki altyapısı üzerinden iletilir. Bu aktarım, talebiniz üzerine ön görüşmenin planlanması (sözleşme öncesi tedbir) için zorunlu olduğundan KVKK m.9/6-b kapsamında arızi olarak gerçekleşir.",
        "Online seanslarda görüntü ve ses, seçtiğimiz görüntülü görüşme uygulamasının yurt dışındaki altyapısı üzerinden iletilebilir. Bu aktarım, talep ettiğiniz terapi hizmetinin online olarak sunulabilmesi için zorunlu olduğundan yine KVKK m.9/6-b kapsamındadır. Bunu istemiyorsanız seanslarımızı yüz yüze planlayabiliriz.",
        "Verilerinizin yurt dışı altyapı üzerinden iletilmesini istemiyorsanız beni telefonla arayabilirsiniz.",
      ],
    },
    {
      id: "ne-kadar-sure-saklanir", b: "Ne kadar süre saklanır?",
      p: [
        "Ön görüşmeden sonra terapi sürecine başlanmazsa yazışmalar en geç 6 ay içinde silinir.",
        "Terapi sürecine başlanırsa, süreçle ilgili kayıtlar hizmetin yürütülmesi için gerekli olduğu süre boyunca ve sona ermesinden sonra yasal yükümlülükler ile olası hukuki uyuşmazlıklar için öngörülen zamanaşımı süreleri kadar saklanır. Süre dolduğunda veriler silinir, yok edilir ya da anonim hâle getirilir.",
      ],
    },
    {
      id: "haklariniz", b: "Haklarınız",
      p: [
        "KVKK m.11 uyarınca şu haklara sahipsiniz:",
      ],
      l: [
        "Kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme",
        "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
        "Yurt içinde ya da yurt dışında aktarıldığı üçüncü kişileri bilme",
        "Eksik ya da yanlış işlenmişse düzeltilmesini isteme",
        "KVKK m.7'deki şartlar çerçevesinde silinmesini ya da yok edilmesini isteme",
        "Düzeltme, silme ya da yok etme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme",
        "Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme",
        "Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
      ],
    },
    {
      id: "basvuru", b: "Nasıl başvurabilirsiniz?",
      p: [
        "Başvurunuzu, kimliğinizi doğrulayabileceğim bilgilerle birlikte yazılı olarak ya da benimle daha önce yazıştığınız e-posta adresinizden dktfeyzasahan@gmail.com adresine iletebilirsiniz. Başvurular, talebin niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.",
      ],
    },
  ],
};

export const gizlilik: YasalMetin = {
  baslik: "Gizlilik Politikası",
  aciklama: "DKT Feyza Şahan web sitesinin gizlilik politikası.",
  guncelleme,
  giris:
    "Bu sayfa, web sitemi ziyaret ettiğinizde ve benimle iletişime geçtiğinizde hangi bilgilerin toplandığını açıklar.",
  bolumler: [
    {
      id: "toplanan-bilgiler", b: "Toplanan bilgiler",
      p: [
        "Siteyi gezmek için hiçbir bilgi vermeniz gerekmez. Sitede form bulunmaz; yalnızca WhatsApp ya da e-postayla yazdığınızda paylaştığınız bilgiler bana ulaşır.",
      ],
    },
    {
      id: "ziyaret-istatistikleri", b: "Ziyaret istatistikleri",
      p: [
        "Bu sitede Google Analytics ya da herhangi bir ziyaretçi ölçüm, reklam veya takip aracı kullanılmaz.",
      ],
    },
    {
      id: "bilgileri-nasil-kullaniy", b: "Bilgileri nasıl kullanıyorum?",
      p: [
        "Mesajlarınızdaki bilgileri yalnızca size dönüş yapmak ve terapi sürecini planlamak için kullanırım. Ayrıntılar KVKK Aydınlatma Metni'nde yer alır.",
      ],
    },
    {
      id: "whatsapp-ve-sosyal-medya", b: "WhatsApp ve sosyal medya",
      p: [
        "WhatsApp ya da Instagram bağlantılarına tıkladığınızda ilgili hizmetin kendi gizlilik politikası geçerli olur. WhatsApp üzerinden yazdığınız mesajlar WhatsApp'ın altyapısında iletilir.",
      ],
    },
    {
      id: "guvenlik", b: "Güvenlik",
      p: [
        "Site HTTPS üzerinden çalışır ve Vercel Inc. tarafından barındırılır. Barındırma sağlayıcısı, güvenlik ve sitenin çalışması için IP adresi gibi teknik sunucu kayıtlarını kısa süreyle tutabilir; bu kayıtlar ziyaretçileri tanımlamak ya da takip etmek için kullanılmaz.",
      ],
    },
    {
      id: "iletisim", b: "İletişim",
      p: ["Sorularınız için: dktfeyzasahan@gmail.com"],
    },
  ],
};

export const cerez: YasalMetin = {
  baslik: "Çerez Politikası",
  aciklama: "DKT Feyza Şahan web sitesinin çerez politikası.",
  guncelleme,
  giris: "Bu sayfa, web sitemde çerezlerin kullanılıp kullanılmadığını açıklar.",
  bolumler: [
    {
      id: "cerez-nedir", b: "Çerez nedir?",
      p: [
        "Çerezler, ziyaret ettiğiniz sitelerin tarayıcınıza kaydettiği küçük metin dosyalarıdır.",
      ],
    },
    {
      id: "bu-sitede-cerez-kullanil", b: "Bu sitede çerez kullanılıyor mu?",
      p: [
        "Hayır. Bu site reklam, pazarlama, analiz ya da takip çerezi kullanmaz. Bu nedenle sitede çerez onay penceresi bulunmaz.",
      ],
    },
    {
      id: "ucuncu-taraf-baglantilar", b: "Üçüncü taraf bağlantılar",
      p: [
        "WhatsApp ve sosyal medya bağlantılarına tıklayarak siteden ayrıldığınızda ilgili hizmetin kendi çerez politikası geçerli olur.",
      ],
    },
    {
      id: "cerezleri-nasil-yonetebi", b: "Çerezleri nasıl yönetebilirsiniz?",
      p: [
        "Tarayıcınızın ayarlarından çerezleri dilediğiniz zaman silebilir ya da engelleyebilirsiniz.",
      ],
    },
  ],
};

