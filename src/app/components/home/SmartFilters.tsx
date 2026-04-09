import { Slider } from "../ui/slider";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Star, Video, Shield, Users, Heart, Bus, Stethoscope, TreePine } from "lucide-react";
import { Card } from "../ui/card";

interface SmartFiltersProps {
  filters: any;
  setFilters: (filters: any) => void;
}

export function SmartFilters({ filters, setFilters }: SmartFiltersProps) {
  const features = [
    { id: "cctv", label: "CCTV Available", icon: Video },
    { id: "liveStreaming", label: "Live Streaming", icon: Video },
    { id: "outdoorPlay", label: "Outdoor Play Area", icon: TreePine },
    { id: "certified", label: "Certified Caregivers", icon: Shield },
    { id: "specialNeeds", label: "Special Needs Support", icon: Heart },
    { id: "transport", label: "Transport Facility", icon: Bus },
    { id: "medical", label: "Medical Tie-up", icon: Stethoscope },
  ];

  return (
    <div className="lg:sticky lg:top-28">
      <Card className="p-6 rounded-[18px] shadow-lg border-border/50">
        <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-primary" />
          Smart Filters
        </h3>

        {/* Price Range */}
        <div className="mb-8">
          <Label className="mb-3 block text-sm">Price Range</Label>
          <Slider
            value={filters.priceRange}
            onValueChange={(value) =>
              setFilters({ ...filters, priceRange: value })
            }
            max={5000}
            step={100}
            className="mb-3"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>

        {/* Rating Filter */}
        <div className="mb-8">
          <Label className="mb-3 block text-sm">Minimum Rating</Label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => setFilters({ ...filters, rating })}
                className={`flex-1 py-2 rounded-xl border-2 transition-all duration-300 ${
                  filters.rating === rating
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {rating}★
              </button>
            ))}
          </div>
        </div>

        {/* Features Toggle */}
        <div className="space-y-4">
          <Label className="text-sm">Features & Amenities</Label>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                  filters.features[feature.id]
                    ? "bg-primary/10 shadow-sm"
                    : "hover:bg-secondary"
                }`}
              >
                <Label
                  htmlFor={feature.id}
                  className="flex items-center gap-2 cursor-pointer flex-1"
                >
                  <Icon className={`w-4 h-4 ${filters.features[feature.id] ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className="text-sm">{feature.label}</span>
                </Label>
                <Switch
                  id={feature.id}
                  checked={filters.features[feature.id]}
                  onCheckedChange={(checked) =>
                    setFilters({
                      ...filters,
                      features: { ...filters.features, [feature.id]: checked },
                    })
                  }
                />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
