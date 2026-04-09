import { MapPin, DollarSign, Users } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Slider } from "../ui/slider";
import { motion } from "motion/react";

export function HeroSection() {
  const heroImage = "https://images.unsplash.com/photo-1650504148053-ae51b12dc1d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGRheWNhcmUlMjBwbGF5aW5nJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzcwOTkyMTYxfDA&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <section className="relative h-[700px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/40 to-accent/50 z-10" />
        <img
          src={heroImage}
          alt="Children learning and playing"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent/20 blur-3xl"
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-40 h-40 rounded-full bg-primary/20 blur-3xl"
          animate={{
            y: [0, -40, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-36 h-36 rounded-full bg-secondary/30 blur-3xl"
          animate={{
            y: [0, 25, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Find the Perfect Care,<br />
            Where Love Meets Learning
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto">
            Verified, rated, and trusted daycare centers near you
          </p>
        </motion.div>

        {/* Glassmorphism Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/95 backdrop-blur-xl rounded-[18px] p-6 md:p-8 shadow-2xl max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location Input */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
              <Input
                placeholder="Enter location"
                className="pl-10 h-12 bg-secondary/50 border-0 rounded-xl focus:bg-secondary"
              />
            </div>

            {/* Age Range */}
            <Select>
              <SelectTrigger className="h-12 bg-secondary/50 border-0 rounded-xl">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <SelectValue placeholder="Age range" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-2">0-2 years</SelectItem>
                <SelectItem value="2-4">2-4 years</SelectItem>
                <SelectItem value="4-6">4-6 years</SelectItem>
                <SelectItem value="6+">6+ years</SelectItem>
              </SelectContent>
            </Select>

            {/* Budget */}
            <Select>
              <SelectTrigger className="h-12 bg-secondary/50 border-0 rounded-xl">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <SelectValue placeholder="Budget" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-1000">Under $1,000</SelectItem>
                <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
                <SelectItem value="2000-3000">$2,000 - $3,000</SelectItem>
                <SelectItem value="3000+">$3,000+</SelectItem>
              </SelectContent>
            </Select>

            {/* Search Button */}
            <Button className="h-12 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105">
              Search Now
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
