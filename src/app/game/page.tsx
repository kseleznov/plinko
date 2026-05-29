"use client";

import { useState } from "react";
import { BetForm } from "@/widgets/bet-form";
import { BetHistoryMini } from "@/widgets/bet-history-mini";
import { BetDrawer } from "@/widgets/bet-drawer";
import { Header } from "@/widgets/header";
import { PlinkoBoard } from "@/widgets/plinko-board";
import { Settings } from "@/widgets/settings";
import { CompactBetBar } from "@/features/place-bet";

export default function Game() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  function openDrawer() {
    setIsDrawerOpen(true);
  }

  function closeDrawer() {
    setIsDrawerOpen(false);
  }

  return (
    <>
      {/* Mobile layout */}
      <div className="flex flex-col h-full pb-[120px] md:hidden">
        <Header />
        <div className="relative flex flex-col flex-1">
          <PlinkoBoard />
          <BetHistoryMini />
        </div>
      </div>
      <CompactBetBar onOpenDrawer={openDrawer} />
      <BetDrawer isOpen={isDrawerOpen} onClose={closeDrawer} />

      {/* Desktop layout */}
      <div className="hidden md:flex h-full items-start pb-16">
        <div className="flex flex-col h-full">
          <BetForm />
          <Settings />
        </div>
        <div className="relative flex flex-col w-full h-full">
          <Header />
          <PlinkoBoard />
          <BetHistoryMini />
        </div>
      </div>
    </>
  );
}
