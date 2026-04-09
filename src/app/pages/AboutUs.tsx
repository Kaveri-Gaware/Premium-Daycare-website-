import { Shield, Heart, Users, Target, CheckCircle, Award } from "lucide-react";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";

const timeline = [
  { year: "2020", event: "NestSphere Founded", description: "Started with a mission to simplify daycare search" },
  { year: "2021", event: "1,000 Daycares Listed", description: "Rapidly expanding our network of verified centers" },
  { year: "2023", event: "AI Matching Launched", description: "Introduced compatibility scoring technology" },
  { year: "2024", event: "50,000 Families Served", description: "Helping families across the nation" },
  { year: "2026", event: "Industry Leader", description: "The most trusted daycare discovery platform" },
];

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every center undergoes rigorous verification to ensure the highest safety standards for your children.",
  },
  {
    icon: Heart,
    title: "Trust & Transparency",
    description: "We believe in honest, transparent information so you can make the best decision for your family.",
  },
  {
    icon: Users,
    title: "Parent Community",
    description: "Building a supportive community where parents can share experiences and support each other.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "Using technology to make daycare discovery simple, efficient, and personalized.",
  },
];

const team = [
  {
    name: "Sarah Mitchell",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
    bio: "Former educator with 15 years of experience in early childhood development.",
  },
  {
    name: "David Park",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    bio: "Tech innovator passionate about using AI to solve real-world problems.",
  },
  {
    name: "Maria Garcia",
    role: "Head of Safety",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
    bio: "Child safety expert ensuring every center meets our rigorous standards.",
  },
];

export function AboutUs() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-20">
        <div className="max-w-[1280px] mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            About NestSphere
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're on a mission to help every family find the perfect daycare where their children can thrive, learn, and grow in a safe and nurturing environment.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Finding quality childcare shouldn't be stressful. NestSphere was created to bring transparency, trust, and simplicity to the daycare search process.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We verify every center, provide detailed safety information, and use AI technology to match families with daycares that fit their unique needs and preferences.
              </p>
            </div>
            <div className="relative h-96 rounded-[18px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1650504148053-ae51b12dc1d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Children learning"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-accent/10">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 rounded-[18px] h-full hover:shadow-xl transition-all">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              From a simple idea to the leading daycare platform
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-accent" />
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <Card className="p-6 rounded-[18px] inline-block">
                      <div className="text-3xl font-bold text-primary mb-2">{item.year}</div>
                      <h3 className="font-semibold text-lg mb-2">{item.event}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </Card>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-accent/10">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Passionate people dedicated to helping families
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 rounded-[18px] text-center hover:shadow-xl transition-all">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-secondary shadow-lg"
                  />
                  <h3 className="font-semibold text-xl mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Verification Model */}
      <section className="py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Verification Process
            </h2>
            <p className="text-lg text-muted-foreground">
              How we ensure every daycare meets our standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: CheckCircle, title: "License Verification", desc: "Confirm all state licenses and certifications" },
              { icon: Shield, title: "Background Checks", desc: "Verify all staff background and qualifications" },
              { icon: Award, title: "Safety Inspection", desc: "On-site evaluation of facilities and equipment" },
              { icon: Users, title: "Parent Reviews", desc: "Collect and verify feedback from real families" },
              { icon: CheckCircle, title: "Regular Audits", desc: "Ongoing monitoring to maintain standards" },
              { icon: Shield, title: "Compliance Check", desc: "Ensure adherence to all regulations" },
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={index} className="p-6 rounded-[18px] hover:shadow-xl transition-all">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
