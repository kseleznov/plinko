"use client";

import { useUserQuery } from "../model/useUserQuery";

export function UserBalance() {
  const { data, isLoading } = useUserQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const formatted =
    data?.balance !== undefined
      ? data.balance.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : "0.00";

  return (
    <div className="flex items-center gap-3 bg-[#0f1923] border border-border-color rounded-full px-4 py-2">
      <button className="w-7 h-7 bg-green rounded-full flex items-center justify-center text-dark font-bold text-lg shrink-0 cursor-pointer">
        +
      </button>
      <span className="text-light text-sm whitespace-nowrap">
        Balance: <span className="text-green font-semibold">{formatted}</span>
      </span>
    </div>
  );
}
