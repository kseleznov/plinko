"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { History, LogOut, Menu } from "lucide-react";
import { UserBalance } from "@/entities/user";
import { useAuthStore } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { SettingsModal } from "@/widgets/settings";

const btnClass =
  "flex items-center gap-2 bg-[#0f1923] border border-border-color rounded-2xl px-5 py-3 text-light text-sm font-medium cursor-pointer hover:bg-[#1a2535] transition-colors";

export function Header() {
  const { clearSession } = useAuthStore();
  const router = useRouter();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    clearSession();
    router.push(ROUTES.SIGN_IN);
  }

  return (
    <>
      <div className="flex justify-between w-full py-2 px-4 border-b border-border-color">
        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="text-gray hover:text-light transition-colors"
          >
            <Menu size={22} />
          </button>
          <h1 className="text-light text-lg font-medium">Plinko</h1>
          <UserBalance />
        </div>
        <button
          onClick={handleLogout}
          className="text-gray hover:text-light transition-colors md:hidden"
        >
          <LogOut size={20} />
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <h1 className="text-light text-lg font-medium">Plinko</h1>
          <UserBalance />
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link href={ROUTES.HISTORY} className={btnClass}>
            <History size={18} />
            History
          </Link>
          <button className={btnClass} onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {isSettingsOpen && (
        <SettingsModal onClose={() => setIsSettingsOpen(false)} />
      )}
    </>
  );
}
