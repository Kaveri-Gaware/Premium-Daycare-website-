import { Shield, Users, Video, Flame, Stethoscope, Lock } from "lucide-react";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

const safetyMetrics = [
  { name: "Staff-to-Child Ratio", score: 95, icon: Users, details: "1:4 ratio exceeds state requirements" },
  { name: "Security Measures", score: 100, icon: Lock, details: "24/7 monitoring, secure entry system" },
  { name: "Fire Safety", score: 100, icon: Flame, details: "Regular drills, up-to-date equipment" },
  { name: "Medical Preparedness", score: 90, icon: Stethoscope, details: "Certified first aid, hospital tie-up" },
  { name: "Surveillance", score: 100, icon: Video, details: "Complete CCTV coverage with live streaming" },
];

export function SafetyTab() {
  const overallScore = Math.round(
    safetyMetrics.reduce((acc, metric) => acc + metric.score, 0) / safetyMetrics.length
  );

  return (
    <div className="space-y-6">
      {/* Overall Safety Score */}
      <Card className="p-8 rounded-[18px] bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Safety Score Index</h3>
            <p className="text-muted-foreground">
              Comprehensive safety evaluation based on multiple criteria
            </p>
          </div>
          <div className="text-6xl font-bold text-primary">{overallScore}</div>
        </div>
        <Progress value={overallScore} className="h-4" />
      </Card>

      {/* Individual Metrics */}
      <div className="space-y-4">
        {safetyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="p-6 rounded-[18px] hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-lg">{metric.name}</h4>
                    <span className="text-2xl font-bold text-primary">{metric.score}%</span>
                  </div>
                  <Progress value={metric.score} className="h-2 mb-3" />
                  <p className="text-sm text-muted-foreground">{metric.details}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Certifications */}
      <Card className="p-6 rounded-[18px]">
        <h3 className="text-xl font-semibold mb-4">Certifications & Compliance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <p className="font-medium">State Licensed</p>
              <p className="text-sm text-muted-foreground">Valid until Dec 2027</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <p className="font-medium">NAEYC Accredited</p>
              <p className="text-sm text-muted-foreground">National standard</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <p className="font-medium">Health Department Approved</p>
              <p className="text-sm text-muted-foreground">Recent inspection: A+</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <p className="font-medium">Background Checks</p>
              <p className="text-sm text-muted-foreground">All staff verified</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
