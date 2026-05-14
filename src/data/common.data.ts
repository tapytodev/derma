export const commonData = {
  brand: "Derma Studio",
  tagline: "Cilt Bakımı & Medikal Estetik",
  whatsapp: {
    number: "905553334455",
    display: "0555 333 44 55",
    url: "https://wa.me/905553334455",
    ctaLabel: "WhatsApp ile danışın",
    floatingLabel: "WhatsApp ile yazın",
  },
  email: "info@dermastudio.com",
  address: "Bağdat Caddesi No:212, Suadiye / İstanbul",
  instagram: {
    handle: "@dermastudio",
    url: "https://instagram.com/dermastudio",
  },
  hours: [
    { day: "Pazartesi – Cuma", time: "09:00 – 20:00" },
    { day: "Cumartesi", time: "10:00 – 18:00" },
    { day: "Pazar", time: "Kapalı" },
  ],
} as const;
