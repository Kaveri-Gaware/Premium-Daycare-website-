import { Star, ThumbsUp } from "lucide-react";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { Avatar } from "../ui/avatar";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ReviewsTabProps {
  rating: number;
  totalReviews: number;
}

const ratingDistribution = [
  { stars: 5, count: 98, percentage: 69 },
  { stars: 4, count: 32, percentage: 23 },
  { stars: 3, count: 8, percentage: 6 },
  { stars: 2, count: 3, percentage: 2 },
  { stars: 1, count: 1, percentage: 1 },
];

const sentimentData = [
  { month: "Aug", score: 4.5 },
  { month: "Sep", score: 4.6 },
  { month: "Oct", score: 4.7 },
  { month: "Nov", score: 4.8 },
  { month: "Dec", score: 4.7 },
  { month: "Jan", score: 4.8 },
  { month: "Feb", score: 4.8 },
];

const reviews = [
  {
    name: "Jessica Williams",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
    rating: 5,
    date: "2 weeks ago",
    text: "Absolutely wonderful daycare! The teachers are caring and professional. My daughter has learned so much and loves going every day. The live streaming feature gives me peace of mind.",
    helpful: 24,
  },
  {
    name: "David Martinez",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
    rating: 5,
    date: "1 month ago",
    text: "Great facilities and excellent curriculum. The staff truly cares about each child's development. Highly recommend!",
    helpful: 18,
  },
  {
    name: "Amanda Lee",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
    rating: 4,
    date: "1 month ago",
    text: "Very good daycare overall. Clean, safe environment with lots of activities. Only minor issue is pickup times can be a bit busy.",
    helpful: 12,
  },
];

export function ReviewsTab({ rating, totalReviews }: ReviewsTabProps) {
  return (
    <div className="space-y-8">
      {/* Overall Rating */}
      <Card className="p-6 rounded-[18px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="text-center mb-6">
              <div className="text-6xl font-bold text-primary mb-2">{rating}</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-muted-foreground">Based on {totalReviews} reviews</p>
            </div>
          </div>

          <div className="space-y-3">
            {ratingDistribution.map((dist) => (
              <div key={dist.stars} className="flex items-center gap-3">
                <span className="text-sm font-medium w-8">{dist.stars}★</span>
                <Progress value={dist.percentage} className="flex-1 h-2" />
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {dist.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Parent Sentiment Graph */}
      <Card className="p-6 rounded-[18px]">
        <h3 className="text-xl font-semibold mb-4">Parent Satisfaction Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={sentimentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis domain={[4, 5]} stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#2F6F6D"
              strokeWidth={3}
              dot={{ fill: "#2F6F6D", r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Individual Reviews */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Recent Reviews</h3>
        {reviews.map((review, index) => (
          <Card key={index} className="p-6 rounded-[18px]">
            <div className="flex items-start gap-4">
              <Avatar className="w-12 h-12">
                <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  {review.text}
                </p>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Helpful ({review.helpful})
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
