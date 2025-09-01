import { Book, Shield, Download, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToPurchase = () => {
    const element = document.getElementById('purchase');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPreview = () => {
    const element = document.getElementById('preview');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Final CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Give Your Child the Gift of India's Greatest Epic
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Start their journey into the rich world of Indian culture and timeless values today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={scrollToPurchase}
              className="bg-background text-foreground px-8 py-4 h-auto font-heading font-semibold text-lg hover:bg-background/90 hover-lift"
              data-testid="button-final-buy-now"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Buy Now - ₹199
            </Button>
            <Button 
              variant="outline"
              onClick={scrollToPreview}
              className="border-primary-foreground text-primary-foreground px-8 py-4 h-auto font-heading font-semibold text-lg hover:bg-primary-foreground/10"
              data-testid="button-final-sample"
            >
              <Download className="mr-2 h-5 w-5" />
              Free Sample First
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-6 text-primary-foreground/80">
            <div className="flex items-center">
              <Shield className="mr-2 h-4 w-4" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center">
              <Download className="mr-2 h-4 w-4" />
              <span>Instant Download</span>
            </div>
            <div className="flex items-center">
              <Heart className="mr-2 h-4 w-4" />
              <span>30-Day Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Book className="text-primary h-6 w-6" />
                <span className="font-heading font-bold text-xl">Mahabharatha for Kids</span>
              </div>
              <p className="text-background/70">
                Bringing India's greatest epic to young minds through beautiful illustrations and engaging storytelling.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-background/70">
                <li>
                  <button 
                    onClick={() => scrollToSection('preview')}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-preview"
                  >
                    Book Preview
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('testimonials')}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-reviews"
                  >
                    Reviews
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('author')}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-author"
                  >
                    About Author
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('faq')}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-faq"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-background/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-link-terms">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-link-privacy">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-link-contact">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-link-support">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
            <p>&copy; 2024 Mahabharatha for Kids. All rights reserved. Made with ❤️ for families who love Indian culture.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
