import { BetState } from "../model/types";

export function RowsSlider({
  rows,
  setRows,
}: Pick<BetState, "rows" | "setRows">) {
  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const convertedRows = Number(event.target.value);
    setRows(convertedRows);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-light text-sm font-medium">Rows</span>
        <span className="flex items-center justify-center bg-[#0f1923] border border-border-color rounded-lg w-10 h-10 text-green font-bold text-sm">
          {rows}
        </span>
      </div>
      <input
        type="range"
        onChange={onChange}
        min="8"
        max="16"
        value={rows}
        className="w-full accent-green cursor-pointer"
      />
      <div className="flex justify-between text-gray text-xs">
        <span>8</span>
        <span>16</span>
      </div>
    </div>
  );
}
