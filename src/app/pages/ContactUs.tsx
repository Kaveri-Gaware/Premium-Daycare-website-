import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";

export function ContactUs() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-secondary/30 to-accent/10">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get In Touch
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <Card className="p-6 rounded-[18px] hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-3">
                Our team is here to help
              </p>
              <a href="mailto:support@nestsphere.com" className="text-primary font-medium hover:underline">
                support@nestsphere.com
              </a>
            </Card>

            <Card className="p-6 rounded-[18px] hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Call Us</h3>
              <p className="text-muted-foreground mb-3">
                Mon-Fri from 8am to 6pm
              </p>
              <a href="tel:1-800-NEST-CARE" className="text-primary font-medium hover:underline">
                1-800-NEST-CARE
              </a>
            </Card>

            <Card className="p-6 rounded-[18px] hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
              <p className="text-muted-foreground mb-3">
                Come say hello at our office
              </p>
              <p className="text-sm">
                123 Market Street<br />
                San Francisco, CA 94103
              </p>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 p-8 rounded-[18px] shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    className="mt-2 rounded-xl h-12"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    className="mt-2 rounded-xl h-12"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="mt-2 rounded-xl h-12"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="mt-2 rounded-xl h-12"
                />
              </div>

              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="How can we help you?"
                  className="mt-2 rounded-xl h-12"
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  className="mt-2 rounded-xl"
                />
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12 font-semibold">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </Card>
        </div>

        {/* Map Section */}
        <Card className="mt-12 rounded-[18px] overflow-hidden shadow-xl">
          <div className="h-96 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
              <p className="text-lg text-muted-foreground">Interactive map would appear here</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
