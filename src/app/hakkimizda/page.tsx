import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import AboutSections from "@/components/about/AboutSections";

export const metadata = {
  title: "Hakkımızda",
  description:
    "Derma Studio — Suadiye’de bilime dayalı, premium bir cilt bakımı ve medikal estetik kliniği.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <AboutSections />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
