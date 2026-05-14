import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ContactSections from "@/components/contact/ContactSections";

export const metadata = {
  title: "İletişim",
  description:
    "Derma Studio — Bağdat Caddesi, Suadiye. Ücretsiz cilt analizi için WhatsApp üzerinden yazabilirsiniz.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <ContactSections />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
