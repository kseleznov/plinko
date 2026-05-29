import { useRef } from "react";
import { placeBet } from "../api/bet";
import { useInvalidateUser } from "@/entities/user";
import { useBetStore } from "./useBetStore";
import { usePendingDropStore } from "./usePendingDropStore";
import { playSound } from "@/shared/lib/playSound";
import { STEP_DURATION_MS, FADE_OUT_MS } from "@/shared/config/constants";

const BUFFER_MS = 50;

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export function useAutoBet() {
  const shouldStop = useRef(false);
  const invalidateUser = useInvalidateUser();
  const {
    bet,
    risk,
    rows,
    numberOfBets,
    stopOnProfit,
    stopOnLoss,
    setIsRunning,
    setCurrentBet,
  } = useBetStore();
  const { setPendingPath } = usePendingDropStore();

  async function startAuto() {
    playSound("start");
    shouldStop.current = false;
    setIsRunning(true);
    setCurrentBet(0);

    let remaining = numberOfBets;
    let done = 0;
    let totalNet = 0;
    const animDuration =
      (rows + 1) * STEP_DURATION_MS + FADE_OUT_MS + BUFFER_MS;

    while (remaining > 0 && !shouldStop.current) {
      try {
        const result = await placeBet({ bet: String(bet), risk, rows });
        setPendingPath(result.path);
        invalidateUser();

        const net = Number(result.payout) - bet;
        totalNet += net;
        remaining--;
        done++;
        setCurrentBet(done);

        if (stopOnProfit > 0 && totalNet >= stopOnProfit) break;
        if (stopOnLoss > 0 && totalNet <= -stopOnLoss) break;

        await sleep(animDuration);
      } catch {
        break;
      }
    }

    setIsRunning(false);
  }

  function stopAuto() {
    shouldStop.current = true;
  }

  return { startAuto, stopAuto };
}
