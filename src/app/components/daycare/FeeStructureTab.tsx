import { ChevronDown, ChevronUp } from "lucide-react";
import { Card } from "../ui/card";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface FeeStructureTabProps {
  basePrice: number;
}

const feeBreakdown = [
  { category: "Tuition (Full-time)", amount: 1850, description: "5 days/week, 7AM-6PM" },
  { category: "Meals (3x daily)", amount: 150, description: "Breakfast, lunch, and snacks" },
  { category: "Transportation", amount: 100, description: "Round-trip service", optional: true },
  { category: "Activity Kit", amount: 50, description: "Monthly learning materials" },
  { category: "Registration Fee", amount: 200, description: "One-time payment", oneTime: true },
];

export function FeeStructureTab({ basePrice }: FeeStructureTabProps) {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleExpand = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const monthlyTotal = feeBreakdown
    .filter((fee) => !fee.oneTime && !fee.optional)
    .reduce((sum, fee) => sum + fee.amount, 0);

  return (
    <div className="space-y-6">
      {/* Total Summary */}
      <Card className="p-8 rounded-[18px] bg-gradient-to-br from-primary to-accent text-white">
        <div className="text-center">
          <p className="text-white/90 mb-2">Total Monthly Fee</p>
          <div className="text-5xl font-bold mb-2">${monthlyTotal}</div>
          <p className="text-white/80 text-sm">+ optional services available</p>
        </div>
      </Card>

      {/* Transparent Pricing Breakdown */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold mb-4">Detailed Breakdown</h3>
        {feeBreakdown.map((fee, index) => (
          <Card key={index} className="rounded-[18px] overflow-hidden">
            <button
              onClick={() => toggleExpand(index)}
              className="w-full p-6 flex items-center justify-between hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <p className="font-semibold flex items-center gap-2">
                    {fee.category}
                    {fee.optional && (
                      <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                        Optional
                      </span>
                    )}
                    {fee.oneTime && (
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                        One-time
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">{fee.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">${fee.amount}</span>
                {expandedItems.includes(index) ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </button>
            <AnimatePresence>
              {expandedItems.includes(index) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-0 border-t border-border bg-secondary/30">
                    <div className="pt-4 space-y-2 text-sm text-muted-foreground">
                      <p>✓ Included in {fee.category.toLowerCase()}</p>
                      <p>
                        {fee.category === "Tuition (Full-time)" &&
                          "• Educational curriculum • Daily activities • Progress reports"}
                        {fee.category === "Meals (3x daily)" &&
                          "• Nutritionist-approved menu • Allergy accommodations • Organic options"}
                        {fee.category === "Transportation" &&
                          "• Door-to-door service • Safe vehicles • Experienced drivers"}
                        {fee.category === "Activity Kit" &&
                          "• Art supplies • Books • Learning toys"}
                        {fee.category === "Registration Fee" &&
                          "• Application processing • Background checks • Enrollment materials"}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>

      {/* Payment Plans */}
      <Card className="p-6 rounded-[18px]">
        <h3 className="text-xl font-semibold mb-4">Payment Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border-2 border-primary rounded-xl">
            <p className="font-semibold mb-2">Monthly</p>
            <p className="text-sm text-muted-foreground">Pay monthly, cancel anytime</p>
          </div>
          <div className="p-4 border-2 border-border rounded-xl hover:border-primary transition-colors">
            <p className="font-semibold mb-2">Quarterly</p>
            <p className="text-sm text-muted-foreground">Save 5% with 3-month plan</p>
          </div>
          <div className="p-4 border-2 border-border rounded-xl hover:border-primary transition-colors">
            <p className="font-semibold mb-2">Annual</p>
            <p className="text-sm text-muted-foreground">Save 10% with yearly plan</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
