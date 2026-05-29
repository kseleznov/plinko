import { useState } from "react";

export function useSettings() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleExpand() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  return {
    isModalOpen,
    handleExpand,
    openModal,
    closeModal,
  };
}
