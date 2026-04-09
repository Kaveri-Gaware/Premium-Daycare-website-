import { ChevronLeft, ChevronRight, MapPin, Star } from "lucide-react";
import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";

const recommendations = [
  {
    id: 7,
    name: "Creative Kids Studio",
    image: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.8,
    price: 1950,
    distance: 1.4,
    reason: "Based on your budget preference",
  },
  {
    id: 8,
    name: "Little Scholars Academy",
    image: "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.9,
    price: 2100,
    distance: 0.9,
    reason: "Highly rated in your area",
  },
  {
    id: 9,
    name: "Wonder Years Preschool",
    image: "https://images.unsplash.com/photo-1630637991997-1cd9c8b41ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.7,
    price: 1850,
    distance: 1.1,
    reason: "Popular among parents",
  },
];

export function RecommendationCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % recommendations.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + recommendations.length) % recommendations.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/30 to-accent/10">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Recommended for You
          </h2>
          <p className="text-muted-foreground text-lg">
            Personalized suggestions based on your preferences
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex gap-6">
              <AnimatePresence mode="wait">
                {recommendations.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{
                      opacity: index === currentIndex ? 1 : 0.3,
                      x: (index - currentIndex) * 420,
                      scale: index === currentIndex ? 1 : 0.9,
                    }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className="min-w-[400px]"
                  >
                    <Card className="overflow-hidden rounded-[18px] shadow-xl hover:shadow-2xl transition-shadow">
                      <Link to={`/daycare/${rec.id}`}>
                        <div className="relative h-64">
                          <img
                            src={rec.image}
                            alt={rec.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4 text-white">
                            <h3 className="font-bold text-xl mb-2">{rec.name}</h3>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span>{rec.rating}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{rec.distance} mi</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <div className="p-5">
                        <p className="text-sm text-muted-foreground mb-3 italic">
                          💡 {rec.reason}
                        </p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl font-bold text-primary">
                              ${rec.price}
                              <span className="text-sm text-muted-foreground font-normal">/mo</span>
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className="bg-primary hover:bg-primary/90 text-white rounded-xl"
                            asChild
                          >
                            <Link to={`/daycare/${rec.id}`}>View Details</Link>
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full w-12 h-12 shadow-lg hover:shadow-xl"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {recommendations.map((_, index) => (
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
        </div>
      </div>
    </section>
  );
}
