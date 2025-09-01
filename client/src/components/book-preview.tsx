import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEmailSubscriptionSchema } from "@shared/schema";
import { z } from "zod";

const emailFormSchema = insertEmailSubscriptionSchema.extend({
  email: z.string().email("Please enter a valid email address"),
});

type EmailFormData = z.infer<typeof emailFormSchema>;

export default function BookPreview() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { toast } = useToast();
  
  const slides = [
    {
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Book page showing Krishna as a child"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      alt: "Book page showing Kurukshetra battlefield"
    },
    {
      src: "https://pixabay.com/get/g18af6c0d85389f45840cd693e0db8edc812c71ef39a7b50046678e5418e37ce605d414d9f3f5ac9f92b94109385930facd1b6e674ac2ed9429197ef8e41bdb19_1280.jpg",
      alt: "Book page showing Draupadi and the Pandavas"
    }
  ];

  const { register, handleSubmit, formState: { errors }, reset } = useForm<EmailFormData>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: {
      subscriptionType: 'free_sample'
    }
  });

  const emailMutation = useMutation({
    mutationFn: async (data: EmailFormData) => {
      return await apiRequest('POST', '/api/email-subscription', data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Free sample will be sent to your email shortly.",
      });
      reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send free sample",
        variant: "destructive",
      });
    },
  });

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const onSubmit = (data: EmailFormData) => {
    emailMutation.mutate(data);
  };

  return (
    <section id="preview" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Book Preview
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a peek inside and see the beautiful illustrations and engaging storytelling that awaits.
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-500" 
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              data-testid="carousel-track"
            >
              {slides.map((slide, index) => (
                <div key={index} className="min-w-full">
                  <img 
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-auto"
                    data-testid={`carousel-slide-${index}`}
                  />
                </div>
              ))}
            </div>
          </div>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-card/90 hover:bg-card shadow-lg hover-lift"
            onClick={previousSlide}
            data-testid="button-carousel-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-card/90 hover:bg-card shadow-lg hover-lift"
            onClick={nextSlide}
            data-testid="button-carousel-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          
          <div className="flex justify-center mt-6 space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-border'
                }`}
                onClick={() => goToSlide(index)}
                data-testid={`carousel-indicator-${index}`}
              />
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-card p-8 rounded-2xl shadow-lg max-w-md mx-auto">
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
              Want to Read More?
            </h3>
            <p className="text-muted-foreground mb-6">
              Download the first 2 chapters absolutely free!
            </p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="Enter your email"
                  className="w-full"
                  data-testid="input-email-sample"
                />
                {errors.email && (
                  <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              <Button
                type="submit"
                disabled={emailMutation.isPending}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-auto py-3 font-heading font-semibold"
                data-testid="button-download-sample"
              >
                <Download className="mr-2 h-4 w-4" />
                {emailMutation.isPending ? "Sending..." : "Download Free Sample"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
