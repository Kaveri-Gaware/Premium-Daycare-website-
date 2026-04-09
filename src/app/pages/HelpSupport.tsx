import { Search, HelpCircle, BookOpen, FileQuestion, MessageCircle } from "lucide-react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

const categories = [
  {
    icon: HelpCircle,
    title: "Getting Started",
    description: "Learn how to use NestSphere",
    articles: 12,
  },
  {
    icon: BookOpen,
    title: "Account & Settings",
    description: "Manage your account preferences",
    articles: 8,
  },
  {
    icon: FileQuestion,
    title: "Daycare Selection",
    description: "Tips for choosing the right center",
    articles: 15,
  },
  {
    icon: MessageCircle,
    title: "Billing & Payments",
    description: "Payment options and plans",
    articles: 10,
  },
];

const popularArticles = [
  "How to search for daycares near me?",
  "What is the Compatibility Score?",
  "How do I schedule a daycare visit?",
  "Understanding safety ratings",
  "How to save and compare daycares?",
  "What payment methods are accepted?",
];

export function HelpSupport() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-secondary/30 to-accent/10">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            How Can We Help You?
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Search our knowledge base or browse categories below
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for help articles..."
              className="pl-12 h-14 rounded-full text-lg shadow-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="p-6 rounded-[18px] hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {category.description}
                </p>
                <p className="text-sm text-primary font-medium">
                  {category.articles} articles
                </p>
              </Card>
            );
          })}
        </div>

        {/* Popular Articles */}
        <Card className="p-8 rounded-[18px] shadow-xl mb-12">
          <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
          <div className="space-y-3">
            {popularArticles.map((article, index) => (
              <button
                key={index}
                className="w-full text-left p-4 rounded-xl hover:bg-secondary transition-colors flex items-center justify-between group"
              >
                <span className="font-medium group-hover:text-primary transition-colors">
                  {article}
                </span>
                <span className="text-muted-foreground group-hover:text-primary">→</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Contact Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8 rounded-[18px] bg-gradient-to-br from-primary/5 to-accent/5">
            <MessageCircle className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Can't find what you're looking for?</h3>
            <p className="text-muted-foreground mb-6">
              Our support team is here to help you with any questions
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl" asChild>
              <Link to="/contact">Contact Support</Link>
            </Button>
          </Card>

          <Card className="p-8 rounded-[18px] bg-gradient-to-br from-accent/10 to-primary/5">
            <FileQuestion className="w-12 h-12 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-2">Submit a Support Ticket</h3>
            <p className="text-muted-foreground mb-6">
              Get personalized help from our team within 24 hours
            </p>
            <Button variant="outline" className="rounded-xl border-2" asChild>
              <Link to="/contact">Create Ticket</Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
