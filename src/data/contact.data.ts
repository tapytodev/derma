export const contactData = {
  hero: {
    eyebrow: "İLETİŞİM",
    title: "Önce bir cilt analizi. Sonrası konuşulur.",
    description:
      "Sorularınız, randevu talepleriniz veya tedavi sonrası ihtiyaçlarınız için en hızlı yol WhatsApp. Aşağıdaki butondan yazabilir, dilerseniz arayabilirsiniz.",
  },
  whatsappCard: {
    title: "Ücretsiz cilt analizi için yazın",
    description:
      "Cildinizle ilgili durumu kısaca anlatın, uzman ekibimiz size uygun randevu saatini önersin.",
    cta: "WhatsApp ile yazın",
  },
  channels: [
    {
      label: "Telefon / WhatsApp",
      value: "0555 333 44 55",
      href: "tel:+905553334455",
      icon: "Phone",
    },
    {
      label: "E-posta",
      value: "info@dermastudio.com",
      href: "mailto:info@dermastudio.com",
      icon: "Mail",
    },
    {
      label: "Adres",
      value: "Bağdat Caddesi No:212, Suadiye / İstanbul",
      href: "https://maps.google.com/?q=Bağdat+Caddesi+212+Suadiye+İstanbul",
      icon: "MapPin",
    },
    {
      label: "Instagram",
      value: "@dermastudio",
      href: "https://instagram.com/dermastudio",
      icon: "Instagram",
    },
  ],
  map: {
    embed:
      "https://www.google.com/maps?q=Ba%C4%9Fdat%20Caddesi%20212%20Suadiye%20%C4%B0stanbul&output=embed",
    title: "Derma Studio konumu",
  },
} as const;
