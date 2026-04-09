import { MapPin, Phone, Mail, Clock, Users, Award } from "lucide-react";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

interface OverviewTabProps {
  data: any;
}

export function OverviewTab({ data }: OverviewTabProps) {
  return (
    <div className="space-y-8">
      {/* Description */}
      <Card className="p-6 rounded-[18px]">
        <h3 className="text-xl font-semibold mb-4">About Us</h3>
        <p className="text-muted-foreground leading-relaxed">{data.description}</p>
      </Card>

      {/* AI Compatibility Score */}
      <Card className="p-6 rounded-[18px] bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">AI Compatibility Score</h3>
          <div className="text-4xl font-bold text-primary">92%</div>
        </div>
        <Progress value={92} className="h-3 mb-4" />
        <p className="text-sm text-muted-foreground">
          This center is an excellent match based on your preferences for location, budget, and features.
        </p>
      </Card>

      {/* Quick Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 rounded-[18px]">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-medium mb-1">Address</p>
              <p className="text-sm text-muted-foreground">{data.address}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 rounded-[18px]">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-medium mb-1">Phone</p>
              <p className="text-sm text-muted-foreground">{data.phone}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 rounded-[18px]">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-medium mb-1">Email</p>
              <p className="text-sm text-muted-foreground">{data.email}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 rounded-[18px]">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-medium mb-1">Hours</p>
              <p className="text-sm text-muted-foreground">{data.hours}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Key Highlights */}
      <Card className="p-6 rounded-[18px]">
        <h3 className="text-xl font-semibold mb-4">Key Highlights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <p className="font-semibold mb-1">1:4 Ratio</p>
            <p className="text-sm text-muted-foreground">Teacher to child</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
              <Award className="w-8 h-8 text-accent" />
            </div>
            <p className="font-semibold mb-1">Certified Staff</p>
            <p className="text-sm text-muted-foreground">100% qualified</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <p className="font-semibold mb-1">10+ Years</p>
            <p className="text-sm text-muted-foreground">Experience</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
