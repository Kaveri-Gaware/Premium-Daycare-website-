import { useState } from "react";
import { useParams, Link } from "react-router";
import { ChevronLeft, Heart, Share2, Flag, Video, Maximize } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageGallery } from "../components/daycare/ImageGallery";
import { OverviewTab } from "../components/daycare/OverviewTab";
import { FacilitiesTab } from "../components/daycare/FacilitiesTab";
import { ReviewsTab } from "../components/daycare/ReviewsTab";
import { SafetyTab } from "../components/daycare/SafetyTab";
import { FeeStructureTab } from "../components/daycare/FeeStructureTab";
import { BookingPanel } from "../components/daycare/BookingPanel";
import { SimilarDaycares } from "../components/daycare/SimilarDaycares";
import { VirtualTourModal } from "../components/daycare/VirtualTourModal";

// Mock data - in a real app, this would come from an API
const daycareData = {
  id: 1,
  name: "Sunshine Learning Center",
  verified: true,
  rating: 4.8,
  reviews: 142,
  price: 1850,
  images: [
    "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    "https://images.unsplash.com/photo-1630637991997-1cd9c8b41ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    "https://images.unsplash.com/photo-1770096679916-2cd9c720d400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    "https://images.unsplash.com/photo-1600880291319-1a7499c191e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  ],
  address: "123 Learning Street, San Francisco, CA 94102",
  phone: "(415) 555-0123",
  email: "hello@sunshinelearning.com",
  hours: "Monday - Friday: 7:00 AM - 6:00 PM",
  description: "Welcome to Sunshine Learning Center, where every child's potential shines bright! We provide a nurturing, safe, and stimulating environment for children aged 6 months to 5 years.",
};

export function DaycareDetail() {
  const { id } = useParams();
  const [isSaved, setIsSaved] = useState(false);
  const [showVirtualTour, setShowVirtualTour] = useState(false);

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="max-w-[1280px] mx-auto px-6 py-6">
        <Button
          variant="ghost"
          className="rounded-xl"
          asChild
        >
          <Link to="/">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Search
          </Link>
        </Button>
      </div>

      {/* Image Gallery */}
      <ImageGallery images={daycareData.images} />

      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {daycareData.name}
                    </h1>
                    {daycareData.verified && (
                      <Badge className="bg-primary text-white">Verified</Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">{daycareData.address}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsSaved(!isSaved)}
                    className="rounded-full"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isSaved ? "fill-red-500 text-red-500" : ""
                      }`}
                    />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Flag className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  className="rounded-xl"
                  onClick={() => setShowVirtualTour(true)}
                >
                  <Maximize className="w-4 h-4 mr-2" />
                  360° Virtual Tour
                </Button>
                <Button variant="outline" className="rounded-xl">
                  <Video className="w-4 h-4 mr-2" />
                  Watch Video
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger value="overview" className="rounded-t-xl">Overview</TabsTrigger>
                <TabsTrigger value="facilities" className="rounded-t-xl">Facilities</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-t-xl">Reviews</TabsTrigger>
                <TabsTrigger value="safety" className="rounded-t-xl">Safety</TabsTrigger>
                <TabsTrigger value="fees" className="rounded-t-xl">Fee Structure</TabsTrigger>
              </TabsList>

              <div className="mt-6">
                <TabsContent value="overview">
                  <OverviewTab data={daycareData} />
                </TabsContent>
                <TabsContent value="facilities">
                  <FacilitiesTab />
                </TabsContent>
                <TabsContent value="reviews">
                  <ReviewsTab rating={daycareData.rating} totalReviews={daycareData.reviews} />
                </TabsContent>
                <TabsContent value="safety">
                  <SafetyTab />
                </TabsContent>
                <TabsContent value="fees">
                  <FeeStructureTab basePrice={daycareData.price} />
                </TabsContent>
              </div>
            </Tabs>
          </div>

          {/* Sticky Booking Panel */}
          <div className="lg:col-span-1">
            <BookingPanel data={daycareData} />
          </div>
        </div>

        {/* Similar Daycares */}
        <SimilarDaycares currentId={daycareData.id} />
      </div>

      {/* Virtual Tour Modal */}
      <VirtualTourModal
        isOpen={showVirtualTour}
        onClose={() => setShowVirtualTour(false)}
        images={daycareData.images}
      />
    </div>
  );
}
