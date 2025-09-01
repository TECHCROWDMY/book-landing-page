import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import ValueProposition from "@/components/value-proposition";
import BookPreview from "@/components/book-preview";
import Testimonials from "@/components/testimonials";
import PurchaseOptions from "@/components/purchase-options";
import AuthorSection from "@/components/author-section";
import FaqSection from "@/components/faq-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ValueProposition />
      <BookPreview />
      <Testimonials />
      <PurchaseOptions />
      <AuthorSection />
      <FaqSection />
      <Footer />
    </div>
  );
}
