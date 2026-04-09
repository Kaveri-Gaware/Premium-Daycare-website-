import { Video, TreePine, Utensils, Bus, BookOpen, Music, Palette, Heart, Stethoscope, Wifi } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle } from "lucide-react";

const facilities = [
  {
    category: "Safety & Security",
    items: [
      { name: "24/7 CCTV Monitoring", icon: Video, available: true },
      { name: "Live Streaming for Parents", icon: Video, available: true },
      { name: "Secure Entry System", icon: CheckCircle, available: true },
      { name: "Fire Safety Equipment", icon: CheckCircle, available: true },
    ],
  },
  {
    category: "Learning & Activities",
    items: [
      { name: "Indoor Play Area", icon: Heart, available: true },
      { name: "Outdoor Playground", icon: TreePine, available: true },
      { name: "Library & Reading Corner", icon: BookOpen, available: true },
      { name: "Music & Dance Room", icon: Music, available: true },
      { name: "Art & Craft Studio", icon: Palette, available: true },
    ],
  },
  {
    category: "Amenities",
    items: [
      { name: "Nutritious Meals", icon: Utensils, available: true },
      { name: "Transportation Service", icon: Bus, available: true },
      { name: "Medical Tie-up", icon: Stethoscope, available: true },
      { name: "WiFi for Parents", icon: Wifi, available: true },
    ],
  },
];

export function FacilitiesTab() {
  return (
    <div className="space-y-6">
      {facilities.map((section, index) => (
        <Card key={index} className="p-6 rounded-[18px]">
          <h3 className="text-xl font-semibold mb-4">{section.category}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    item.available ? "bg-primary/5" : "bg-muted"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.available ? "bg-primary/10" : "bg-muted-foreground/10"
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      item.available ? "text-primary" : "text-muted-foreground"
                    }`} />
                  </div>
                  <span className={item.available ? "font-medium" : "text-muted-foreground"}>
                    {item.name}
                  </span>
                  {item.available && (
                    <Badge className="ml-auto bg-primary/20 text-primary hover:bg-primary/30">
                      Available
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}
