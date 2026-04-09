import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "motion/react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Mother of 2",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    text: "NestSphere made finding the perfect daycare so easy! The compatibility score helped us narrow down our options, and we found an amazing center just 10 minutes from home. My kids love it there!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Father of 1",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    text: "The transparency in pricing and safety features gave us peace of mind. We could see real reviews from other parents and even take a virtual tour before visiting. Highly recommend!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Mother of 3",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    text: "As a working mom, the live streaming feature was a game-changer. I can check in on my little one throughout the day. The platform made it so easy to find a center with all the features we needed.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/10">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Parents Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from families who found their perfect daycare
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-8 md:p-12 rounded-[18px] shadow-2xl relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-8 right-8 opacity-10">
                  <Quote className="w-32 h-32 text-primary" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-6 mb-6">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-secondary shadow-lg"
                    />
                    <div>
                      <h3 className="font-bold text-xl">
                        {testimonials[currentIndex].name}
                      </h3>
                      <p className="text-muted-foreground">
                        {testimonials[currentIndex].role}
                      </p>
                      <div className="flex gap-1 mt-2">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <span key={i} className="text-yellow-400">★</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-lg leading-relaxed text-foreground/90 italic">
                    "{testimonials[currentIndex].text}"
                  </p>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-border hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
