import { Star, Send, Smile, Meh, Frown } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { useState } from "react";
import { toast } from "sonner";

export function Feedback() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [sentiment, setSentiment] = useState<string>("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your feedback! We appreciate your input.");
    setRating(0);
    setSentiment("");
    setComment("");
  };

  const sentiments = [
    { id: "happy", label: "Excellent", icon: Smile, color: "text-green-500" },
    { id: "neutral", label: "Good", icon: Meh, color: "text-yellow-500" },
    { id: "sad", label: "Needs Improvement", icon: Frown, color: "text-red-500" },
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-secondary/30 to-accent/10">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            We Value Your Feedback
          </h1>
          <p className="text-muted-foreground text-lg">
            Help us improve NestSphere by sharing your thoughts and experiences
          </p>
        </div>

        <Card className="p-8 md:p-12 rounded-[18px] shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Star Rating */}
            <div className="text-center">
              <Label className="text-lg mb-4 block">How would you rate your experience?</Label>
              <div className="flex justify-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-12 h-12 transition-colors ${
                        star <= (hoveredRating || rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-sm text-muted-foreground">
                  {rating === 5 && "Amazing! We're thrilled you love NestSphere!"}
                  {rating === 4 && "Great! We're glad you had a good experience."}
                  {rating === 3 && "Good! We appreciate your feedback."}
                  {rating === 2 && "We're sorry to hear that. We'll work to improve."}
                  {rating === 1 && "We apologize for your experience. Please tell us more."}
                </p>
              )}
            </div>

            {/* Emotional Feedback */}
            <div>
              <Label className="text-lg mb-4 block">How do you feel about our service?</Label>
              <div className="grid grid-cols-3 gap-4">
                {sentiments.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSentiment(s.id)}
                      className={`p-6 rounded-[18px] border-2 transition-all ${
                        sentiment === s.id
                          ? "border-primary bg-primary/10 scale-105"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Icon className={`w-12 h-12 mx-auto mb-3 ${s.color}`} />
                      <p className="font-medium text-sm">{s.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment Box */}
            <div>
              <Label htmlFor="comment" className="text-lg mb-2 block">
                Tell us more about your experience
              </Label>
              <Textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts, suggestions, or any issues you encountered..."
                rows={6}
                className="rounded-xl"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Your feedback helps us create a better experience for all parents
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg text-white rounded-xl h-14 text-lg font-semibold transition-all hover:scale-105"
            >
              <Send className="w-5 h-5 mr-2" />
              Submit Feedback
            </Button>
          </form>
        </Card>

        {/* Appreciation Message */}
        <Card className="mt-8 p-6 rounded-[18px] bg-gradient-to-br from-primary/5 to-accent/5 text-center">
          <p className="text-muted-foreground">
            💙 Thank you for taking the time to help us improve. Your voice matters to us!
          </p>
        </Card>
      </div>
    </div>
  );
}
