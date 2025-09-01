import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tablet, Book, Check, ShoppingCart } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertPhysicalBookRequestSchema } from "@shared/schema";
import { z } from "zod";

const physicalBookFormSchema = insertPhysicalBookRequestSchema.extend({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(10, "Please provide a complete address"),
});

type PhysicalBookFormData = z.infer<typeof physicalBookFormSchema>;

export default function PurchaseOptions() {
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<PhysicalBookFormData>({
    resolver: zodResolver(physicalBookFormSchema),
  });

  const physicalBookMutation = useMutation({
    mutationFn: async (data: PhysicalBookFormData) => {
      return await apiRequest('POST', '/api/physical-book-request', data);
    },
    onSuccess: () => {
      toast({
        title: "Request Submitted!",
        description: "We'll contact you within 24 hours to confirm your order.",
      });
      reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit request",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PhysicalBookFormData) => {
    physicalBookMutation.mutate(data);
  };

  const handleEbookPurchase = (platform: string) => {
    // In a real implementation, these would redirect to actual purchase links
    toast({
      title: "Redirecting...",
      description: `Opening ${platform} store`,
    });
  };

  return (
    <section id="purchase" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Your Copy Today
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the format that works best for your family
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Ebook Option */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover-lift" data-testid="card-ebook-option">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Tablet className="text-primary h-8 w-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Digital Ebook</h3>
              <div className="text-4xl font-bold text-primary mb-2">₹199</div>
              <p className="text-muted-foreground mb-6">Instant download, read on any device</p>
              
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <Check className="text-primary mr-3 h-5 w-5" />
                  <span>Instant download after purchase</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-primary mr-3 h-5 w-5" />
                  <span>High-quality illustrations</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-primary mr-3 h-5 w-5" />
                  <span>Compatible with all devices</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-primary mr-3 h-5 w-5" />
                  <span>Lifetime access</span>
                </li>
              </ul>
              
              <div className="space-y-3">
                <Button 
                  onClick={() => handleEbookPurchase('Amazon Kindle')}
                  className="w-full bg-primary text-primary-foreground py-3 h-auto font-heading font-semibold hover:bg-primary/90"
                  data-testid="button-amazon-kindle"
                >
                  <span className="mr-2">📱</span>Buy on Amazon Kindle
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => handleEbookPurchase('Google Play Books')}
                  className="w-full border-border text-foreground py-3 h-auto font-heading font-semibold hover:bg-muted"
                  data-testid="button-google-play"
                >
                  <span className="mr-2">📚</span>Google Play Books
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => handleEbookPurchase('Apple Books')}
                  className="w-full border-border text-foreground py-3 h-auto font-heading font-semibold hover:bg-muted"
                  data-testid="button-apple-books"
                >
                  <span className="mr-2">🍎</span>Apple Books
                </Button>
              </div>
            </div>
          </div>
          
          {/* Physical Copy Option */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover-lift" data-testid="card-physical-option">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Book className="text-accent h-8 w-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Physical Copy</h3>
              <div className="text-4xl font-bold text-accent mb-2">₹499</div>
              <p className="text-muted-foreground mb-6">Print-on-demand, delivered to your door</p>
              
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center">
                  <Check className="text-accent mr-3 h-5 w-5" />
                  <span>High-quality paper printing</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-accent mr-3 h-5 w-5" />
                  <span>Perfect binding</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-accent mr-3 h-5 w-5" />
                  <span>Shipped within 7-10 days</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-accent mr-3 h-5 w-5" />
                  <span>Available in India</span>
                </li>
              </ul>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Input
                    {...register("name")}
                    type="text"
                    placeholder="Your Name"
                    className="w-full"
                    data-testid="input-name-physical"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="Email Address"
                    className="w-full"
                    data-testid="input-email-physical"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Textarea
                    {...register("address")}
                    placeholder="Delivery Address"
                    rows={3}
                    className="w-full"
                    data-testid="textarea-address"
                  />
                  {errors.address && (
                    <p className="text-destructive text-sm mt-1">{errors.address.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    {...register("phone")}
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    className="w-full"
                    data-testid="input-phone"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={physicalBookMutation.isPending}
                  className="w-full bg-accent text-accent-foreground py-3 h-auto font-heading font-semibold hover:bg-accent/90"
                  data-testid="button-request-physical"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {physicalBookMutation.isPending ? "Submitting..." : "Request Physical Copy"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
