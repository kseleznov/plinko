import { X, Volume2, Zap } from "lucide-react";
import { useSoundStore } from "@/shared/lib/soundStore";

interface SettingsModalProps {
  onClose: () => void;
}

export function SettingsModal({ onClose }: SettingsModalProps) {
  const { isMuted, toggleMute } = useSoundStore();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="relative w-[480px] rounded-2xl bg-[#111827] p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray hover:text-light transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold text-light">Settings</h2>
        <p className="mt-1 text-gray text-sm">
          Customize your gaming experience
        </p>

        <div className="mt-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Volume2 size={24} className="text-green shrink-0" />
              <div>
                <p className="text-light font-semibold">Sound Effects</p>
                <p className="text-gray text-sm">
                  Play sound effects during gameplay
                </p>
              </div>
            </div>
            <Toggle checked={!isMuted} onChange={toggleMute} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Zap size={24} className="text-green shrink-0" />
              <div>
                <p className="text-light font-semibold">Animations</p>
                <p className="text-gray text-sm">
                  Enable smooth ball animations
                </p>
              </div>
            </div>
            <Toggle checked />
          </div>
        </div>

        <hr className="my-6 border-border-color" />

        <div className="flex flex-col gap-1 text-sm">
          <p className="text-light">
            Version: <span className="text-gray">1.0.0</span>
          </p>
          <p className="text-light">
            Mode: <span className="text-gray">Demo (Mock API)</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked?: boolean;
  onChange?: () => void;
}) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange ?? (() => {})}
        className="sr-only peer"
      />
      <div className="w-12 h-6 rounded-full bg-[#2a2f3e] peer-checked:bg-green transition-colors" />
      <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-6" />
    </label>
  );
}
