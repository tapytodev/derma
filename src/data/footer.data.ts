export const footerData = {
  brand: "Derma Studio",
  description:
    "Suadiye’de premium cilt bakım ve medikal estetik kliniği. Bilimsel yaklaşım, sessiz lüks.",
  columns: [
    {
      title: "Klinik",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "Hizmetler",
      links: [
        { label: "Hydrafacial", href: "/#hizmetler" },
        { label: "Lazer Epilasyon", href: "/#hizmetler" },
        { label: "Leke Tedavisi", href: "/#hizmetler" },
        { label: "Botoks & Dolgu", href: "/#hizmetler" },
      ],
    },
    {
      title: "İletişim",
      links: [
        { label: "0555 333 44 55", href: "tel:+905553334455" },
        { label: "info@dermastudio.com", href: "mailto:info@dermastudio.com" },
        { label: "@dermastudio", href: "https://instagram.com/dermastudio" },
      ],
    },
  ],
  legal: "Tüm hakları saklıdır.",
} as const;
