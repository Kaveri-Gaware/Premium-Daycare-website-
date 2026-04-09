import { Shield, Award, Users, ThumbsUp } from "lucide-react";
import { motion } from "motion/react";

const trustStats = [
  {
    icon: Shield,
    value: "100%",
    label: "Verified Centers",
    description: "Every center undergoes rigorous background checks",
  },
  {
    icon: Users,
    value: "50K+",
    label: "Happy Parents",
    description: "Families trust us with their most precious ones",
  },
  {
    icon: Award,
    value: "5K+",
    label: "Certified Daycares",
    description: "Only the best centers make it to our platform",
  },
  {
    icon: ThumbsUp,
    value: "98%",
    label: "Satisfaction Rate",
    description: "Parents love our service and recommendations",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Parents Trust NestSphere
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're committed to making your daycare search safe, transparent, and stress-free
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-4xl font-bold text-foreground mb-2">
                  {stat.value}
                </h3>
                <p className="font-semibold text-lg mb-2">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
