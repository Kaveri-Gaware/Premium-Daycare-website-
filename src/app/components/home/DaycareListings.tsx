import { useState } from "react";
import { List, MapIcon, Heart, Video, Utensils, Bus, MapPin, Star, CheckCircle, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { motion } from "motion/react";
import { Link } from "react-router";

interface DaycareListingsProps {
  viewMode: "list" | "map";
  setViewMode: (mode: "list" | "map") => void;
  filters: any;
}

// Mock data for daycare centers
const daycares = [
  {
    id: 1,
    name: "Sunshine Learning Center",
    image: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVzY2hvb2wlMjBjbGFzc3Jvb20lMjBicmlnaHR8ZW58MXx8fHwxNzcwOTkyMTYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    reviews: 142,
    price: 1850,
    distance: 1.2,
    features: ["CCTV", "Meals", "Transport"],
    compatibility: 92,
    availableSeats: 3,
    verified: true,
  },
  {
    id: 2,
    name: "Little Explorers Academy",
    image: "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZGNhcmUlMjBjZW50ZXIlMjBtb2Rlcm58ZW58MXx8fHwxNzcwOTkyMTYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    reviews: 198,
    price: 2150,
    distance: 0.8,
    features: ["CCTV", "Live Stream", "Meals"],
    compatibility: 95,
    availableSeats: 5,
    verified: true,
  },
  {
    id: 3,
    name: "Rainbow Kids Daycare",
    image: "https://images.unsplash.com/photo-1630637991997-1cd9c8b41ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwb3V0ZG9vciUyMHBsYXlncm91bmR8ZW58MXx8fHwxNzcwOTkyMTYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    reviews: 89,
    price: 1650,
    distance: 2.1,
    features: ["Outdoor Play", "Meals", "Transport"],
    compatibility: 88,
    availableSeats: 2,
    verified: true,
  },
  {
    id: 4,
    name: "Bright Beginnings Preschool",
    image: "https://images.unsplash.com/photo-1770096679916-2cd9c720d400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXljYXJlJTIwdGVhY2hlciUyMGNoaWxkcmVufGVufDF8fHx8MTc3MDk5MjE2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.6,
    reviews: 76,
    price: 1950,
    distance: 1.5,
    features: ["CCTV", "Medical", "Meals"],
    compatibility: 90,
    availableSeats: 4,
    verified: true,
  },
  {
    id: 5,
    name: "Happy Hearts Learning",
    image: "https://images.unsplash.com/photo-1600880291319-1a7499c191e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXJzZXJ5JTIwcm9vbSUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MDk5MjE2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    reviews: 234,
    price: 2350,
    distance: 0.5,
    features: ["CCTV", "Live Stream", "Transport", "Medical"],
    compatibility: 97,
    availableSeats: 1,
    verified: true,
  },
  {
    id: 6,
    name: "Growing Minds Center",
    image: "https://images.unsplash.com/photo-1650504148053-ae51b12dc1d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGRheWNhcmUlMjBwbGF5aW5nJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzcwOTkyMTYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.5,
    reviews: 63,
    price: 1750,
    distance: 1.9,
    features: ["Outdoor Play", "Meals"],
    compatibility: 85,
    availableSeats: 6,
    verified: true,
  },
];

export function DaycareListings({ viewMode, setViewMode, filters }: DaycareListingsProps) {
  const [savedDaycares, setSavedDaycares] = useState<number[]>([]);
  const [compareList, setCompareList] = useState<number[]>([]);

  const toggleSave = (id: number) => {
    setSavedDaycares((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: number) => {
    setCompareList((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  return (
    <div>
      {/* Header with View Toggle */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold mb-1">Available Daycare Centers</h2>
          <p className="text-muted-foreground">
            Found {daycares.length} centers matching your criteria
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="rounded-xl"
          >
            <List className="w-4 h-4 mr-2" />
            List
          </Button>
          <Button
            variant={viewMode === "map" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("map")}
            className="rounded-xl"
          >
            <MapIcon className="w-4 h-4 mr-2" />
            Map
          </Button>
        </div>
      </div>

      {/* Listings Grid */}
      {viewMode === "list" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {daycares.map((daycare, index) => (
            <motion.div
              key={daycare.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden rounded-[18px] hover:shadow-2xl transition-all duration-300 group">
                <Link to={`/daycare/${daycare.id}`}>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={daycare.image}
                      alt={daycare.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Compatibility Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-accent text-white font-semibold px-3 py-1 rounded-full shadow-lg">
                        {daycare.compatibility}% Match
                      </Badge>
                    </div>
                    {/* Verified Badge */}
                    {daycare.verified && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-white font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Verified
                        </Badge>
                      </div>
                    )}
                    {/* Available Seats Alert */}
                    {daycare.availableSeats <= 3 && (
                      <div className="absolute bottom-4 left-4 animate-pulse">
                        <Badge className="bg-red-500 text-white font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Only {daycare.availableSeats} seats left
                        </Badge>
                      </div>
                    )}
                  </div>
                </Link>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <Link to={`/daycare/${daycare.id}`}>
                        <h3 className="font-semibold text-lg mb-1 hover:text-primary transition-colors">
                          {daycare.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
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
                    </div>
                    <button
                      onClick={() => toggleSave(daycare.id)}
                      className="p-2 rounded-full hover:bg-secondary transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          savedDaycares.includes(daycare.id)
                            ? "fill-red-500 text-red-500"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Features */}
                  <div className="flex items-center gap-2 mb-4">
                    {daycare.features.includes("CCTV") && (
                      <Badge variant="outline" className="rounded-lg">
                        <Video className="w-3 h-3 mr-1" />
                        CCTV
                      </Badge>
                    )}
                    {daycare.features.includes("Meals") && (
                      <Badge variant="outline" className="rounded-lg">
                        <Utensils className="w-3 h-3 mr-1" />
                        Meals
                      </Badge>
                    )}
                    {daycare.features.includes("Transport") && (
                      <Badge variant="outline" className="rounded-lg">
                        <Bus className="w-3 h-3 mr-1" />
                        Transport
                      </Badge>
                    )}
                  </div>

                  {/* Compatibility Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-muted-foreground">Compatibility</span>
                      <span className="font-semibold text-primary">{daycare.compatibility}%</span>
                    </div>
                    <Progress value={daycare.compatibility} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Starting from</p>
                      <p className="text-2xl font-bold text-primary">
                        ${daycare.price}
                        <span className="text-sm text-muted-foreground font-normal">/mo</span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleCompare(daycare.id)}
                        className={`rounded-xl ${
                          compareList.includes(daycare.id)
                            ? "bg-primary text-white"
                            : ""
                        }`}
                      >
                        Compare
                      </Button>
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-white rounded-xl"
                        asChild
                      >
                        <Link to={`/daycare/${daycare.id}`}>Schedule Visit</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="h-[600px] bg-secondary rounded-[18px] flex items-center justify-center">
          <div className="text-center">
            <MapIcon className="w-16 h-16 text-primary mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">Map view coming soon</p>
            <p className="text-sm text-muted-foreground mt-2">
              Interactive map with daycare pins will be displayed here
            </p>
          </div>
        </div>
      )}

      {/* Compare Bar */}
      {compareList.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30"
        >
          <Card className="px-6 py-4 shadow-2xl rounded-full bg-gradient-to-r from-primary to-accent text-white">
            <div className="flex items-center gap-4">
              <span className="font-semibold">
                {compareList.length} centers selected
              </span>
              <Button
                variant="secondary"
                size="sm"
                className="rounded-full"
              >
                Compare Now
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
