import { Calendar as CalendarIcon, MessageCircle, Phone, Mail, Clock } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Calendar } from "../ui/calendar";
import { useState } from "react";

interface BookingPanelProps {
  data: any;
}

export function BookingPanel({ data }: BookingPanelProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
  ];

  return (
    <div className="lg:sticky lg:top-28 space-y-4">
      {/* Pricing Card */}
      <Card className="p-6 rounded-[18px] shadow-lg">
        <div className="mb-6">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-bold text-primary">${data.price}</span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <p className="text-sm text-muted-foreground">Starting from</p>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12 font-semibold shadow-lg hover:shadow-xl transition-all">
            Schedule a Visit
          </Button>
          <Button variant="outline" className="w-full rounded-xl h-12 font-semibold">
            Request Information
          </Button>
        </div>

        {/* Quick Contact */}
        <div className="mt-6 pt-6 border-t border-border space-y-3">
          <p className="text-sm font-medium mb-3">Quick Contact</p>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors">
            <Phone className="w-5 h-5 text-primary" />
            <span className="text-sm">Call Now</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors">
            <MessageCircle className="w-5 h-5 text-primary" />
            <span className="text-sm">Chat with Admin</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors">
            <Mail className="w-5 h-5 text-primary" />
            <span className="text-sm">Send Email</span>
          </button>
        </div>
      </Card>

      {/* Visit Booking Calendar */}
      <Card className="p-6 rounded-[18px] shadow-lg">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-primary" />
          Book a Visit
        </h3>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border-0"
          disabled={(date) => date < new Date()}
        />

        {/* Time Slots */}
        {date && (
          <div className="mt-4">
            <p className="text-sm font-medium mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Available Times
            </p>
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-2 text-sm rounded-lg border-2 transition-all ${
                    selectedTime === time
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
            {selectedTime && (
              <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-white rounded-xl">
                Confirm Visit
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Availability Alert */}
      <Card className="p-4 rounded-[18px] bg-red-50 border-red-200">
        <Badge className="bg-red-500 text-white mb-2 animate-pulse">High Demand</Badge>
        <p className="text-sm text-red-800">Only 3 spots remaining this month</p>
      </Card>
    </div>
  );
}
