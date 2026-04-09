import { Phone } from "lucide-react";
import { useState } from "react";

export function EmergencyButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      className="fixed bottom-8 right-8 z-40 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-red-500/50 transition-all duration-300 hover:scale-105">
        <Phone className={`w-5 h-5 ${isHovered ? 'animate-pulse' : ''}`} />
        <span className="font-medium">Emergency Helpline</span>
      </div>
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full animate-ping" />
    </button>
  );
}
