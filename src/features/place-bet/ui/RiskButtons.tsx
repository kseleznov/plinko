import { Button } from "@/shared/ui/button";
import type { RiskLevel } from "@/shared/config/constants";

const riskLevels: RiskLevel[] = ["LOW", "MEDIUM", "HIGH"];

const riskActiveVariants: Record<
  RiskLevel,
  "riskActiveLow" | "riskActiveMedium" | "riskActiveHigh"
> = {
  LOW: "riskActiveLow",
  MEDIUM: "riskActiveMedium",
  HIGH: "riskActiveHigh",
};

interface RiskButtonsProps {
  risk: RiskLevel;
  setRisk: (risk: RiskLevel) => void;
}

export function RiskButtons({ risk, setRisk }: RiskButtonsProps) {
  return (
    <div className="flex gap-2">
      {riskLevels.map((level) => (
        <Button
          key={level}
          variant={risk === level ? riskActiveVariants[level] : "risk"}
          onClick={() => setRisk(level)}
        >
          {level}
        </Button>
      ))}
    </div>
  );
}
