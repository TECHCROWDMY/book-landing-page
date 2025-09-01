import { Button } from "@/components/ui/button";
import { Download, Eye, Star, Users } from "lucide-react";

export default function HeroSection() {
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

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Mahabharatha for Kids{" "}
              <span className="text-primary">A Magical Retelling</span> of India's Greatest Epic
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Beautifully illustrated, simplified stories for children to connect with Indian culture and values. Perfect for ages 6-12.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                onClick={scrollToPurchase}
                className="bg-primary text-primary-foreground px-8 py-4 h-auto font-heading font-semibold text-lg hover:bg-primary/90 hover-lift"
                data-testid="button-get-copy"
              >
                <Download className="mr-2 h-5 w-5" />
                Get Your Copy Now
              </Button>
              <Button 
                variant="outline"
                onClick={scrollToPreview}
                className="border-border text-foreground px-8 py-4 h-auto font-heading font-semibold text-lg hover:bg-muted"
                data-testid="button-free-sample"
              >
                <Eye className="mr-2 h-5 w-5" />
                Free Sample
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Star className="text-yellow-400 mr-1 h-4 w-4 fill-current" />
                <span className="font-medium">4.9/5 rating</span>
              </div>
              <div className="flex items-center">
                <Users className="text-primary mr-1 h-4 w-4" />
                <span className="font-medium">500+ families</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative mx-auto w-80 h-96 lg:w-96 lg:h-[30rem]">
              <img 
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=500" 
                alt="Mahabharatha for Kids book cover" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl hover-lift" 
                data-testid="img-book-cover"
              />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-card rounded-xl shadow-lg p-4 animate-fade-in">
                <img 
                  src="https://images.unsplash.com/photo-1580477667995-2b94f01c9516?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=120" 
                  alt="Sample illustration" 
                  className="w-full h-full object-cover rounded-lg" 
                  data-testid="img-sample-illustration"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
