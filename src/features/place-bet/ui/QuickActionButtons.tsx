import { Button } from "@/shared/ui/button";
import type { UseBetHook } from "../model/types";

const quickActions = [
  { label: "1/2", value: "1/2" },
  { label: "2X", value: "2x" },
  { label: "MAX", value: "max" },
];

export function QuickActionButtons({
  handleQuickButtonClick,
}: Pick<UseBetHook, "handleQuickButtonClick">) {
  return (
    <div className="flex gap-2">
      {quickActions.map(({ label, value }) => (
        <Button
          key={value}
          variant="quick"
          onClick={() => handleQuickButtonClick(value)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
