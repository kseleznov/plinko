import { create } from "zustand";

interface PendingDropState {
  pendingPath: string | null;
  setPendingPath: (path: string | null) => void;
}

export const usePendingDropStore = create<PendingDropState>((set) => ({
  pendingPath: null,
  setPendingPath: (path) => set({ pendingPath: path }),
}));
