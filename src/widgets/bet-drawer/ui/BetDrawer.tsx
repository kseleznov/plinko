"use client";

import { X } from "lucide-react";
import { BetForm } from "@/widgets/bet-form";

interface BetDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BetDrawer({ isOpen, onClose }: BetDrawerProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/50 md:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <div
        className={`fixed inset-y-0 right-0 z-40 w-full max-w-[360px] bg-[#1A1F2E] border-l border-border-color transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 text-gray hover:text-light transition-colors"
        >
          <X size={20} />
        </button>
        <div className="h-full overflow-y-auto">
          <BetForm />
        </div>
      </div>
    </>
  );
}
