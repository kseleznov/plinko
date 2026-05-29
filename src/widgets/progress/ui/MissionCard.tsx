import { Target, CheckCircle2 } from "lucide-react";
import { formatCredits } from "@/shared/lib/formatCredits";
import type { Mission } from "../model/types";

export function MissionCard({ mission }: { mission: Mission }) {
  const pct = Math.min(
    Math.round((mission.progress / mission.target) * 100),
    100,
  );

  return (
    <div
      className={`border rounded-2xl p-4 flex gap-3 ${mission.claimable ? "bg-[#0c1f15] border-green/40" : "bg-[#0c1420] border-border-color"}`}
    >
      <div className="w-10 h-10 rounded-xl bg-[#1a2535] flex items-center justify-center shrink-0 mt-0.5">
        {mission.claimable ? (
          <CheckCircle2 size={20} className="text-green" />
        ) : (
          <Target size={20} className="text-[#3b82f6]" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-light text-sm font-semibold">{mission.title}</p>
        <p className="text-gray text-xs mt-0.5">{mission.description}</p>
        <div className="flex items-center justify-between mt-2 mb-1 text-xs text-gray">
          <span>
            {mission.progress} / {mission.target}
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-[3px] bg-[#1a2535] rounded-full overflow-hidden mb-2">
          <div
            className={`h-full rounded-full ${mission.claimable ? "bg-green" : "bg-[#3b82f6]"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green inline-block" />
              <span className="text-light text-xs font-medium">
                {formatCredits(mission.creditReward)}
              </span>
            </div>
            <span className="text-yellow-400 text-xs">
              +{mission.xpReward} XP
            </span>
          </div>
          {mission.claimable && (
            <span className="text-green text-xs font-semibold">Ready!</span>
          )}
        </div>
      </div>
    </div>
  );
}
