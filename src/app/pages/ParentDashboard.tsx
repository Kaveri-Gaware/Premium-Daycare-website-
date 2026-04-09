import { Heart, Clock, Users, FileText, Bell, MessageSquare } from "lucide-react";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

const savedDaycares = [
  {
    id: 1,
    name: "Sunshine Learning Center",
    image: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.8,
    price: 1850,
    savedDate: "2 days ago",
  },
  {
    id: 2,
    name: "Little Explorers Academy",
    image: "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    rating: 4.9,
    price: 2150,
    savedDate: "1 week ago",
  },
];

const enrollments = [
  {
    childName: "Emma Johnson",
    daycare: "Sunshine Learning Center",
    status: "Active",
    nextPayment: "March 1, 2026",
  },
];

export function ParentDashboard() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-secondary/30 to-accent/10">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Parent Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your daycare searches and enrollments
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 rounded-[18px] hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Heart className="w-8 h-8 text-primary" />
              <span className="text-3xl font-bold text-primary">
                {savedDaycares.length}
              </span>
            </div>
            <p className="font-medium">Saved Daycares</p>
          </Card>

          <Card className="p-6 rounded-[18px] hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-accent" />
              <span className="text-3xl font-bold text-accent">
                {enrollments.length}
              </span>
            </div>
            <p className="font-medium">Active Enrollments</p>
          </Card>

          <Card className="p-6 rounded-[18px] hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-primary" />
              <span className="text-3xl font-bold text-primary">3</span>
            </div>
            <p className="font-medium">Scheduled Visits</p>
          </Card>

          <Card className="p-6 rounded-[18px] hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Bell className="w-8 h-8 text-accent" />
              <span className="text-3xl font-bold text-accent">5</span>
            </div>
            <p className="font-medium">New Notifications</p>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="saved" className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent mb-8">
            <TabsTrigger value="saved" className="rounded-t-xl">
              <Heart className="w-4 h-4 mr-2" />
              Saved Daycares
            </TabsTrigger>
            <TabsTrigger value="enrollments" className="rounded-t-xl">
              <Users className="w-4 h-4 mr-2" />
              Enrollments
            </TabsTrigger>
            <TabsTrigger value="visits" className="rounded-t-xl">
              <Clock className="w-4 h-4 mr-2" />
              Scheduled Visits
            </TabsTrigger>
            <TabsTrigger value="community" className="rounded-t-xl">
              <MessageSquare className="w-4 h-4 mr-2" />
              Community
            </TabsTrigger>
          </TabsList>

          <TabsContent value="saved">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedDaycares.map((daycare) => (
                <Card key={daycare.id} className="overflow-hidden rounded-[18px] hover:shadow-xl transition-all">
                  <img
                    src={daycare.image}
                    alt={daycare.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-2">{daycare.name}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-muted-foreground">
                        ⭐ {daycare.rating}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        Saved {daycare.savedDate}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-xl" asChild>
                        <Link to={`/daycare/${daycare.id}`}>View Details</Link>
                      </Button>
                      <Button variant="outline" className="rounded-xl">
                        <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="enrollments">
            <div className="space-y-4">
              {enrollments.map((enrollment, index) => (
                <Card key={index} className="p-6 rounded-[18px]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        {enrollment.childName}
                      </h3>
                      <p className="text-muted-foreground mb-2">
                        {enrollment.daycare}
                      </p>
                      <Badge className="bg-primary/20 text-primary">
                        {enrollment.status}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">
                        Next Payment
                      </p>
                      <p className="font-semibold">{enrollment.nextPayment}</p>
                      <Button className="mt-3 rounded-xl" size="sm">
                        View Progress
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="visits">
            <Card className="p-12 rounded-[18px] text-center">
              <Clock className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Scheduled Visits</h3>
              <p className="text-muted-foreground mb-6">
                Book a visit to any daycare center you're interested in
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl" asChild>
                <Link to="/">Browse Daycares</Link>
              </Button>
            </Card>
          </TabsContent>

          <TabsContent value="community">
            <Card className="p-12 rounded-[18px] text-center">
              <MessageSquare className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Parent Community Forum</h3>
              <p className="text-muted-foreground mb-6">
                Connect with other parents, share experiences, and ask questions
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl">
                Join Discussion
              </Button>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
