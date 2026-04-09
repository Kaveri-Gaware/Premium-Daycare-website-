import { useState } from "react";
import { HeroSection } from "../components/home/HeroSection";
import { SmartFilters } from "../components/home/SmartFilters";
import { DaycareListings } from "../components/home/DaycareListings";
import { RecommendationCarousel } from "../components/home/RecommendationCarousel";
import { TestimonialsSection } from "../components/home/TestimonialsSection";
import { TrustSection } from "../components/home/TrustSection";
import { FAQSection } from "../components/home/FAQSection";

export function Home() {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    rating: 0,
    features: {
      cctv: false,
      liveStreaming: false,
      outdoorPlay: false,
      certified: false,
      specialNeeds: false,
      transport: false,
      medical: false,
    },
    ageRange: "",
    availability: "",
  });

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sticky Filters */}
          <div className="lg:col-span-1">
            <SmartFilters filters={filters} setFilters={setFilters} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <DaycareListings
              viewMode={viewMode}
              setViewMode={setViewMode}
              filters={filters}
            />
          </div>
        </div>
      </div>

      {/* Additional Sections */}
      <RecommendationCarousel />
      <TrustSection />
      <TestimonialsSection />
      <FAQSection />
    </div>
  );
}
