import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "age-group",
    question: "What age group is this book for?",
    answer: "The book is designed for children ages 6-12, but younger children can enjoy it as a read-aloud story with parents, and older children will appreciate the deeper cultural lessons."
  },
  {
    id: "religious-cultural",
    question: "Is it religious or cultural?",
    answer: "The book focuses on the cultural and moral aspects of the Mahabharatha rather than religious elements. It emphasizes universal values like courage, wisdom, family bonds, and making good choices."
  },
  {
    id: "physical-copy",
    question: "How do I get the physical copy?",
    answer: "Simply fill out the form in the Physical Copy section above. We'll contact you within 24 hours to confirm your order and arrange payment. The book is printed on-demand and usually ships within 7-10 business days."
  },
  {
    id: "availability",
    question: "Is it available outside India?",
    answer: "The ebook is available worldwide through Amazon Kindle, Google Play Books, and Apple Books. Physical copies are currently only available within India, but we're working on international shipping options."
  },
  {
    id: "sharing",
    question: "Can I share the ebook with family members?",
    answer: "Yes! The ebook can be shared with your immediate family members according to the platform's family sharing policies. Most platforms allow sharing across 3-6 devices within the same household."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about the book
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq) => (
            <AccordionItem 
              key={faq.id}
              value={faq.id}
              className="bg-card rounded-lg shadow-md border-0"
              data-testid={`faq-item-${faq.id}`}
            >
              <AccordionTrigger 
                className="px-6 py-4 font-heading font-semibold text-foreground hover:bg-muted/50 transition-colors rounded-lg hover:no-underline"
                data-testid={`faq-question-${faq.id}`}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent 
                className="px-6 pb-4 text-muted-foreground"
                data-testid={`faq-answer-${faq.id}`}
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
