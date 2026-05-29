"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, History, User } from "lucide-react";
import { ROUTES } from "@/shared/config/routes";

const NAV_ITEMS = [
  { label: "Game", icon: Home, href: ROUTES.GAME },
  { label: "Progress", icon: Trophy, href: ROUTES.PROGRESS },
  { label: "History", icon: History, href: ROUTES.HISTORY },
  { label: "Profile", icon: User, href: ROUTES.PROFILE },
];

export function BottomNav() {
  const pathname = usePathname();

  if (pathname.startsWith("/auth")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#0f1923] border-t border-border-color flex z-50">
      {NAV_ITEMS.map(({ label, icon: Icon, href }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center justify-center gap-1 relative"
          >
            {isActive && (
              <span className="absolute top-0 left-0 right-0 h-0.5 bg-green" />
            )}
            <Icon size={20} className={isActive ? "text-green" : "text-gray"} />
            <span
              className={`text-xs ${isActive ? "text-green" : "text-gray"}`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
