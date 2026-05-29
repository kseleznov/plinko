import { cva } from "class-variance-authority";

export const buttonVariants = cva("", {
  variants: {
    variant: {
      auth: "flex items-center justify-center bg-[#009966] text-light p-[5px] rounded-[8px] w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
      link: "text-[#00C950]",
      quick:
        "flex-1 flex items-center justify-center bg-[#0f1923] text-light border border-border-color rounded-lg py-3 text-sm font-semibold uppercase cursor-pointer hover:bg-[#1a2535] transition-colors",
      risk: "flex-1 flex items-center justify-center bg-[#0f1923] text-gray border border-border-color rounded-lg py-3 text-sm font-semibold cursor-pointer hover:bg-[#1a2535] transition-colors",
      riskActive:
        "flex-1 flex items-center justify-center bg-[#0a2e18] text-green border border-green rounded-lg py-3 text-sm font-semibold cursor-pointer",
      riskActiveLow:
        "flex-1 flex items-center justify-center bg-[#0a2e18] text-green border border-green rounded-lg py-3 text-sm font-semibold cursor-pointer",
      riskActiveMedium:
        "flex-1 flex items-center justify-center bg-[#2e1a00] text-orange-400 border border-orange-400 rounded-lg py-3 text-sm font-semibold cursor-pointer",
      riskActiveHigh:
        "flex-1 flex items-center justify-center bg-[#2e0a0a] text-red-400 border border-red-400 rounded-lg py-3 text-sm font-semibold cursor-pointer",
      bet: "w-full flex items-center justify-center bg-green text-dark rounded-lg py-4 text-base font-bold cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed",
      stop: "w-full flex items-center justify-center bg-red-500 text-white rounded-lg py-4 text-base font-bold cursor-pointer hover:bg-red-600 transition-colors",
    },
  },
});
