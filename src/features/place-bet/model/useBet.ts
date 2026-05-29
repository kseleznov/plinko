import { useState } from "react";
import { placeBet } from "../api/bet";
import { useInvalidateUser, useUserQuery } from "@/entities/user";
import { useBetStore } from "./useBetStore";
import { usePendingDropStore } from "./usePendingDropStore";
import { useRecentBetsStore } from "@/entities/bet";
import { playSound } from "@/shared/lib/playSound";

export function useBet() {
  const [isLoading, setIsLoading] = useState(false);
  const invalidateUser = useInvalidateUser();
  const { bet, risk, rows, setBet } = useBetStore();
  const { setPendingPath } = usePendingDropStore();
  const { data: userData } = useUserQuery();
  const addBet = useRecentBetsStore((s) => s.addBet);

  async function onSubmit(event: { preventDefault(): void }) {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    playSound("start");
    try {
      const result = await placeBet({ bet: String(bet), risk, rows });
      setPendingPath(result.path);
      addBet(result);
      invalidateUser();
    } finally {
      setIsLoading(false);
    }
  }

  function handleQuickButtonClick(button: string) {
    switch (button) {
      case "1/2":
        setBet(bet / 2);
        break;
      case "2x":
        setBet(bet * 2);
        break;
      case "max":
        if (userData) setBet(userData.balance);
        break;
      default:
        setBet(bet);
    }
  }

  return {
    onSubmit,
    handleQuickButtonClick,
    isLoading,
  };
}
