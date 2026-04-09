import { Star, MapPin } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Link } from "react-router";

interface SimilarDaycaresProps {
  currentId: number;
}

const similarDaycares = [
  {
    id: 2,
    name: "Little Explorers Academy",
    image: "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.9,
    reviews: 198,
    price: 2150,
    distance: 0.8,
  },
  {
    id: 3,
    name: "Rainbow Kids Daycare",
    image: "https://images.unsplash.com/photo-1630637991997-1cd9c8b41ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.7,
    reviews: 89,
    price: 1650,
    distance: 2.1,
  },
  {
    id: 4,
    name: "Bright Beginnings Preschool",
    image: "https://images.unsplash.com/photo-1770096679916-2cd9c720d400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.6,
    reviews: 76,
    price: 1950,
    distance: 1.5,
  },
];

export function SimilarDaycares({ currentId }: SimilarDaycaresProps) {
  return (
    <section className="mt-20">
      <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
        Similar Daycare Centers
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {similarDaycares.map((daycare) => (
          <Card key={daycare.id} className="overflow-hidden rounded-[18px] hover:shadow-xl transition-all group">
            <Link to={`/daycare/${daycare.id}`}>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={daycare.image}
                  alt={daycare.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </Link>
            <div className="p-5">
              <Link to={`/daycare/${daycare.id}`}>
                <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors">
                  {daycare.name}
                </h3>
              </Link>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground">{daycare.rating}</span>
                </div>
                <span>•</span>
                <span>{daycare.reviews} reviews</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{daycare.distance} mi</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div>
                  <p className="text-2xl font-bold text-primary">
                    ${daycare.price}
                    <span className="text-sm text-muted-foreground font-normal">/mo</span>
                  </p>
                </div>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl"
                  asChild
                >
                  <Link to={`/daycare/${daycare.id}`}>View</Link>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
