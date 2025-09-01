import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    rating: 5,
    content: "My 7-year-old couldn't stop reading! The illustrations made it magical and she's asking me to tell her more stories from the Mahabharatha.",
    author: "Priya Sharma",
    role: "Mother of 2",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60"
  },
  {
    id: 2,
    rating: 5,
    content: "Finally found a way to share our culture with our kids that they actually enjoy. The stories are beautifully adapted for children.",
    author: "Raj Patel",
    role: "Father of 3",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60"
  },
  {
    id: 3,
    rating: 5,
    content: "Perfect for bedtime stories! The illustrations are gorgeous and my kids love learning about Indian mythology this way.",
    author: "Meera Singh",
    role: "Teacher & Mom",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Parents Are Saying
          </h2>
          <p className="text-lg text-muted-foreground">
            Join 500+ parents already introducing Mahabharatha to their kids
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-card p-6 rounded-xl shadow-md hover-lift"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 text-sm">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-muted-foreground italic mb-4">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                  data-testid={`avatar-${testimonial.id}`}
                />
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
