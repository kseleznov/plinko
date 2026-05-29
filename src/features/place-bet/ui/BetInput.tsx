import type { BetState } from "../model/types";

export function BetInput({ bet, setBet }: Pick<BetState, "bet" | "setBet">) {
  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const convertedBet = Number(event.target.value);

    setBet(convertedBet);
  }

  return (
    <div className="flex items-center bg-[#0f1923] border border-border-color rounded-lg px-3 py-3 gap-3">
      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-green text-dark text-base font-bold shrink-0 leading-none">
        +
      </span>
      <input
        type="number"
        value={bet}
        onChange={onChange}
        className="bg-transparent text-light text-base w-full outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
}
