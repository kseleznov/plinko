"use client";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  RowsSlider,
  BetInput,
  QuickActionButtons,
  RiskButtons,
  useBet,
  useBetStore,
  useAutoBet,
} from "@/features/place-bet";

export function BetForm() {
  const { onSubmit, handleQuickButtonClick, isLoading } = useBet();
  const { startAuto, stopAuto } = useAutoBet();

  const {
    bet,
    setBet,
    risk,
    setRisk,
    rows,
    setRows,
    mode,
    setMode,
    numberOfBets,
    setNumberOfBets,
    stopOnProfit,
    setStopOnProfit,
    stopOnLoss,
    setStopOnLoss,
    isRunning,
    currentBet,
  } = useBetStore();

  return (
    <form
      onSubmit={onSubmit}
      className="w-[320px] flex flex-col h-full gap-4 p-4 bg-[#1A1F2ECC] border border-border-color"
    >
      <div className="flex rounded-full bg-[#0f1923] p-1">
        <button
          type="button"
          onClick={() => setMode("manual")}
          className={`flex-1 py-2 text-sm font-medium rounded-full transition-colors ${
            mode === "manual"
              ? "bg-[#2a2f3e] text-light"
              : "text-gray hover:text-light"
          }`}
        >
          Manual
        </button>
        <button
          type="button"
          onClick={() => setMode("auto")}
          className={`flex-1 py-2 text-sm font-medium rounded-full transition-colors ${
            mode === "auto"
              ? "bg-[#2a2f3e] text-light"
              : "text-gray hover:text-light"
          }`}
        >
          Auto
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-light text-sm font-medium">Bet Amount</span>
        <BetInput bet={bet} setBet={setBet} />
        <QuickActionButtons handleQuickButtonClick={handleQuickButtonClick} />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-light text-sm font-medium">Risk</span>
        <RiskButtons risk={risk} setRisk={setRisk} />
      </div>

      <RowsSlider rows={rows} setRows={setRows} />

      {mode === "auto" && (
        <>
          <div className="flex flex-col gap-2">
            <span className="text-light text-sm font-medium">
              Number of Bets
            </span>
            <Input
              type="number"
              value={numberOfBets}
              onChange={(e) => {
                const v = Number(e.target.value);
                setNumberOfBets(v > 0 ? v : 1);
              }}
              min={1}
              disabled={isRunning}
            />
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col gap-2 flex-1">
              <span className="text-light text-sm font-medium">
                Stop on Profit
              </span>
              <Input
                type="number"
                value={stopOnProfit === 0 ? "" : stopOnProfit}
                onChange={(e) => setStopOnProfit(Number(e.target.value))}
                placeholder="0.00"
                step="0.01"
                min={0}
                disabled={isRunning}
              />
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <span className="text-light text-sm font-medium">
                Stop on Loss
              </span>
              <Input
                type="number"
                value={stopOnLoss === 0 ? "" : stopOnLoss}
                onChange={(e) => setStopOnLoss(Number(e.target.value))}
                placeholder="0.00"
                step="0.01"
                min={0}
                disabled={isRunning}
              />
            </div>
          </div>
        </>
      )}

      {mode === "auto" ? (
        isRunning ? (
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-gray text-sm">Bets</span>
              <span className="text-light text-sm font-medium">
                {currentBet} / {numberOfBets}
              </span>
            </div>
            <Button type="button" variant="stop" onClick={stopAuto}>
              Stop Auto
            </Button>
          </div>
        ) : (
          <Button type="button" variant="bet" onClick={startAuto}>
            Start Auto
          </Button>
        )
      ) : (
        <Button type="submit" variant="bet" disabled={isLoading}>
          Bet
        </Button>
      )}
    </form>
  );
}
