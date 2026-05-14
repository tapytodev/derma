export const aboutData = {
  hero: {
    eyebrow: "HAKKIMIZDA",
    title: "Sade, bilimsel ve özen dolu bir klinik.",
    description:
      "Derma Studio, 2014’ten bu yana Suadiye’de dermatoloji uzmanlığı ve medikal estetiği bir araya getiriyor. Hızlı sonuçlar yerine, cildinize uzun vadede iyi gelen bir yaklaşım sunuyoruz.",
    image:
      "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=1200&q=80",
    imageAlt: "Derma Studio resepsiyon alanı",
  },
  story: {
    eyebrow: "FELSEFE",
    title: "Aceleye getirilmeyen güzellik.",
    paragraphs: [
      "Çalışmalarımızın özünde tek bir ilke var: cildin biyolojisine saygı duyan, kanıta dayalı bir bakım. Her tedaviyi cildinizin gerçek ihtiyacına göre planlıyor, gereksiz işlemlere yer vermiyoruz.",
      "Bu yüzden klinikte sizi yoğun bir randevu trafiği değil, ihtiyacınız kadar zaman karşılıyor. Doktor görüşmesinden uygulamaya, kontrol seansından bakım önerisine kadar her adım dikkatle kurgulanıyor.",
      "Premium bir klinik deneyiminin abartılı olmak zorunda olmadığına inanıyoruz. Sade, sessiz ve güvenilir — Derma Studio bu üç kelimeyle özetlenebilir.",
    ],
  },
  facility: {
    eyebrow: "KLİNİK",
    title: "Mekânımız",
    description:
      "Doğal ışık, sessiz odalar ve son teknoloji cihazlar bir arada.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000&q=80",
        alt: "Klinik bekleme alanı",
      },
      {
        src: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1000&q=80",
        alt: "Tedavi odası",
      },
      {
        src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1000&q=80",
        alt: "Medikal cihaz",
      },
      {
        src: "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?w=1000&q=80",
        alt: "Konsültasyon odası",
      },
    ],
  },
  hygiene: {
    eyebrow: "HİJYEN & GÜVENLİK",
    title: "Hastane düzeyinde protokoller",
    description:
      "Her hastanın güvenliği için titiz bir prosedür izliyoruz. Hijyen, isteğe bağlı değil — standardımız.",
    items: [
      {
        title: "Tek kullanımlık sarf",
        description: "İğne, kanül ve tüm tek kullanımlık malzemeler hasta bazında açılır.",
        icon: "PackageOpen",
      },
      {
        title: "Otoklav sterilizasyon",
        description: "Yeniden kullanılan tüm aletler hastane düzeyinde otoklavda sterilize edilir.",
        icon: "Sparkles",
      },
      {
        title: "Cihaz kalibrasyonu",
        description: "Cihazlarımız üretici servis kontrolünden geçer, kayıt altında tutulur.",
        icon: "Gauge",
      },
      {
        title: "Yüzey dezenfeksiyonu",
        description: "Her seans sonrası uygulama alanı tıbbi dezenfektanlarla temizlenir.",
        icon: "SprayCan",
      },
      {
        title: "Yazılı onam süreci",
        description: "Her tedavi öncesi süreç, riskler ve beklentiler birlikte değerlendirilir.",
        icon: "FileSignature",
      },
      {
        title: "Kayıt ve takip",
        description: "Tedavi geçmişiniz dijital olarak saklanır, kontrol seansları planlanır.",
        icon: "Folder",
      },
    ],
  },
} as const;
