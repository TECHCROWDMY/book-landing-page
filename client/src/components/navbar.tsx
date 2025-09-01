import { Book } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Book className="text-primary text-2xl h-6 w-6" />
            <span className="font-heading font-bold text-xl text-foreground">
              Mahabharatha for Kids
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('preview')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-preview"
            >
              Preview
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-testimonials"
            >
              Reviews
            </button>
            <button 
              onClick={() => scrollToSection('author')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-author"
            >
              Author
            </button>
            <button 
              onClick={() => scrollToSection('faq')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-faq"
            >
              FAQ
            </button>
          </div>
          <Button 
            onClick={() => scrollToSection('purchase')}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="nav-buy-now"
          >
            Buy Now
          </Button>
        </div>
      </div>
    </nav>
  );
}
