import { useGameConfigQuery } from "@/entities/game";
import { cn } from "@/shared/lib/cn";
import { BOARD_PADDING, H_SPACING } from "../model/constants";
import { slotColor } from "@/shared/lib/slotColor";
import type { RiskLevel } from "@/shared/config/constants";

interface MultiplierSlotsProps {
  rows: number;
  risk: RiskLevel;
  landedSlots: Set<number>;
}

export function MultiplierSlots({
  rows,
  risk,
  landedSlots,
}: MultiplierSlotsProps) {
  const { data: gameConfig } = useGameConfigQuery();
  const multipliers = gameConfig?.payoutTables[risk]?.[rows];
  const boardWidth = rows * H_SPACING + 2 * BOARD_PADDING;

  return (
    <div className="flex gap-1" style={{ width: boardWidth }}>
      {multipliers?.map((multiplier, index) => {
        const color = slotColor(multiplier);
        const isLanded = landedSlots.has(index);

        return (
          <div
            key={index}
            className={cn(
              "flex flex-1 items-center justify-center rounded-lg text-xs font-bold aspect-square transition-all duration-300",
              isLanded && "scale-110",
            )}
            style={{
              border: `2px solid ${color}`,
              color,
              backgroundColor: isLanded ? `${color}33` : "transparent",
            }}
          >
            {multiplier}x
          </div>
        );
      })}
    </div>
  );
}
