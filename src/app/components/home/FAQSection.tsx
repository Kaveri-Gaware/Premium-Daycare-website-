import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqs = [
  {
    question: "How does NestSphere verify daycare centers?",
    answer: "Every daycare center on our platform undergoes a comprehensive verification process including background checks, license verification, safety inspections, and quality assessments. We also regularly review parent feedback to ensure continued quality.",
  },
  {
    question: "What is the Compatibility Score?",
    answer: "Our AI-powered Compatibility Score analyzes your preferences (location, budget, features, etc.) and matches them with daycare center offerings. A higher score means the center better aligns with your specific needs and requirements.",
  },
  {
    question: "Are there any fees for using NestSphere?",
    answer: "No! NestSphere is completely free for parents. We believe every family deserves access to quality childcare information. Daycare centers pay a small fee to be listed on our platform, which helps us maintain our verification and quality standards.",
  },
  {
    question: "Can I visit a daycare center before enrolling?",
    answer: "Absolutely! We strongly encourage scheduling visits to any daycare centers you're considering. You can use our platform to book tours directly with centers. Many also offer virtual tours if you'd like to preview before an in-person visit.",
  },
  {
    question: "What if I'm not satisfied with a daycare center?",
    answer: "Your satisfaction and your child's wellbeing are our top priorities. If you have concerns about a center, please contact us immediately. We take all feedback seriously and will investigate any issues. We also maintain a transparent review system so other parents can make informed decisions.",
  },
  {
    question: "How often are reviews and ratings updated?",
    answer: "Reviews and ratings are updated in real-time as parents submit feedback. We monitor all reviews for authenticity and only display verified reviews from parents who have actually used the daycare center's services.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to know about finding the perfect daycare
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-[18px] px-6 overflow-hidden"
              >
                <AccordionTrigger className="hover:no-underline py-6 text-left">
                  <span className="font-semibold text-lg">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
