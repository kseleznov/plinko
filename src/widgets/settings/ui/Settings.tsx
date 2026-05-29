"use client";

import { Expand, Settings as SettingsIcon } from "lucide-react";
import { useSettings } from "../model/useSettings";
import { SettingsModal } from "./SettingsModal";

export function Settings() {
  const { handleExpand, isModalOpen, openModal, closeModal } = useSettings();

  return (
    <>
      <div className="max-w-[320px] p-2 flex justify-between bg-[#1A1F2ECC] border border-border-color">
        <Expand
          color="#99A1AF"
          className="cursor-pointer"
          onClick={handleExpand}
        />
        <SettingsIcon
          color="#99A1AF"
          className="cursor-pointer"
          onClick={openModal}
        />
      </div>

      {isModalOpen && <SettingsModal onClose={closeModal} />}
    </>
  );
}
