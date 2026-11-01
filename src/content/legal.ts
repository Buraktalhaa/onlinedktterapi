// Yasal metin iskeletleri. Köşeli parantezli kısımlar ve metnin tamamı
// yayından önce bir hukukçu tarafından kontrol edilmelidir.
export type YasalMetin = {
  baslik: string;
  aciklama: string;
  guncelleme: string;
  giris: string;
  bolumler: { id: string; b: string; p?: string[]; l?: string[] }[];
};

export const kvkk: YasalMetin = {
  baslik: "KVKK Aydınlatma Metni",
  aciklama: "Dkt. Feyza Şahan web sitesi üzerinden paylaşılan kişisel verilerin işlenmesine ilişkin aydınlatma metni.",
  guncelleme: "27 Ekim 2026",
  giris: "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, web sitem üzerinden benimle iletişime geçtiğinizde kişisel verilerinizin nasıl işlendiğini açıklar.",
  bolumler: [
    { id: "sorumlu", b: "Veri sorumlusu", p: ["Dkt. Feyza Şahan — Dil ve Konuşma Terapisti, Yatağan / Muğla. İletişim: dktfeyzasahan@gmail.com"] },
    { id: "veriler", b: "Hangi verileri işliyorum?", p: ["Ön görüşme formunda paylaştığınız bilgiler:"], l: ["Ad soyad, telefon numarası, e-posta adresi (isteğe bağlı)", "Kimin için yazdığınız ve mesajınızda paylaştığınız bilgiler", "Formu gönderdiğiniz tarih ve saat"] },
    { id: "amac", b: "Hangi amaçla?", p: ["Yalnızca ön görüşme talebinize dönüş yapmak ve sizinle iletişim kurmak için. Bu bilgiler pazarlama amacıyla kullanılmaz."] },
    { id: "hukuki", b: "Hukuki sebep", p: ["[Hukukçu tarafından doldurulacak: KVKK m.5 ve m.6 kapsamındaki dayanak.]"] },
    { id: "aktarim", b: "Verileriniz kimlerle paylaşılır?", p: ["Üçüncü kişilerle paylaşılmaz. Form mesajları e-posta ile iletilirken teknik hizmet sağlayıcılardan yararlanılır. [Kullanılan hizmet sağlayıcılar ve yurt dışı aktarım durumu burada belirtilecek.]"] },
    { id: "saklama", b: "Ne kadar süre saklanır?", p: ["[Saklama süresi hukukçu ile belirlenecek.] Süre dolduğunda veriler silinir ya da anonim hâle getirilir."] },
    { id: "haklar", b: "Haklarınız", p: ["KVKK'nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini ya da silinmesini isteme ve diğer haklarınızı kullanabilirsiniz. Başvurunuzu dktfeyzasahan@gmail.com adresine iletebilirsiniz."] },
  ],
};

export const gizlilik: YasalMetin = {
  baslik: "Gizlilik Politikası",
  aciklama: "Dkt. Feyza Şahan web sitesinin gizlilik politikası.",
  guncelleme: "27 Ekim 2026",
  giris: "Bu sayfa, web sitemi ziyaret ettiğinizde ve benimle iletişime geçtiğinizde hangi bilgilerin toplandığını ve bunlara nasıl yaklaştığımı açıklar.",
  bolumler: [
    { id: "toplanan", b: "Toplanan bilgiler", p: ["Siteyi gezmek için hiçbir bilgi vermeniz gerekmez. Yalnızca ön görüşme formunu doldurduğunuzda yazdığınız bilgiler bana ulaşır."] },
    { id: "olcum", b: "Ziyaret istatistikleri", p: ["Sitenin kaç kez ziyaret edildiğini görmek için çerez kullanmayan, kişiyi tanımlamayan bir ölçüm aracı (Vercel Web Analytics) kullanıyorum. [Hukukçu kontrolü: kullanılan aracın veri işleme koşulları.]"] },
    { id: "kullanim", b: "Bilgileri nasıl kullanıyorum?", p: ["Form bilgilerini yalnızca size dönüş yapmak için kullanırım. Ayrıntılar KVKK Aydınlatma Metni'nde yer alır."] },
    { id: "guvenlik", b: "Güvenlik", p: ["Site HTTPS üzerinden çalışır; formda paylaştığınız bilgiler şifreli bağlantıyla iletilir."] },
    { id: "degisiklik", b: "Değişiklikler", p: ["Bu politika güncellendiğinde sayfanın başındaki tarih değişir."] },
    { id: "iletisim", b: "İletişim", p: ["Sorularınız için: dktfeyzasahan@gmail.com"] },
  ],
};

export const cerez: YasalMetin = {
  baslik: "Çerez Politikası",
  aciklama: "Dkt. Feyza Şahan web sitesinin çerez politikası.",
  guncelleme: "27 Ekim 2026",
  giris: "Bu sayfa, web sitemde çerezlerin kullanılıp kullanılmadığını açıklar.",
  bolumler: [
    { id: "nedir", b: "Çerez nedir?", p: ["Çerezler, ziyaret ettiğiniz sitelerin tarayıcınıza kaydettiği küçük metin dosyalarıdır."] },
    { id: "kullanim", b: "Bu sitede çerez kullanılıyor mu?", p: ["Bu site reklam ya da takip çerezi kullanmaz. Ziyaret istatistikleri çerez kullanmayan bir araçla ölçülür. [Hukukçu kontrolü: zorunlu teknik çerezler varsa burada listelenecek.]"] },
    { id: "ucuncu", b: "Üçüncü taraf bağlantılar", p: ["WhatsApp ve Instagram bağlantılarına tıkladığınızda ilgili hizmetin kendi çerez politikası geçerli olur."] },
    { id: "yonetim", b: "Çerezleri nasıl yönetebilirsiniz?", p: ["Tarayıcınızın ayarlarından çerezleri dilediğiniz zaman silebilir ya da engelleyebilirsiniz."] },
  ],
};
