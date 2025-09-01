import { Baby, Palette, Heart } from "lucide-react";

export default function ValueProposition() {
  return (
    <section id="benefits" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose This Book?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Designed specifically for young minds to absorb India's greatest epic through engaging storytelling and beautiful visuals.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card p-8 rounded-xl shadow-md hover-lift text-center" data-testid="card-child-friendly">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Baby className="text-primary text-2xl h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
              Child-Friendly Language
            </h3>
            <p className="text-muted-foreground">
              Complex epic stories simplified into easy-to-understand language that makes the Mahabharatha accessible for children.
            </p>
          </div>
          <div className="bg-card p-8 rounded-xl shadow-md hover-lift text-center" data-testid="card-colorful-illustrations">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Palette className="text-accent text-2xl h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
              Colorful Illustrations
            </h3>
            <p className="text-muted-foreground">
              Vibrant, engaging illustrations on every page that bring the characters and stories to life, keeping kids captivated.
            </p>
          </div>
          <div className="bg-card p-8 rounded-xl shadow-md hover-lift text-center" data-testid="card-cultural-values">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="text-secondary text-2xl h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
              Cultural Values
            </h3>
            <p className="text-muted-foreground">
              A timeless way to pass down culture, values, and wisdom from India's greatest epic to the next generation.
            </p>
          </div>
        </div>
        <div className="mt-16 flex justify-center">
          <img 
            src="https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
            alt="Family reading together" 
            className="rounded-2xl shadow-lg max-w-4xl w-full h-auto" 
            data-testid="img-family-reading"
          />
        </div>
      </div>
    </section>
  );
}
