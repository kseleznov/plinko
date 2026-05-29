"use client";

import Image from "next/image";
import { useState } from "react";
import { TrendingUp, Trophy, Flame, Pencil } from "lucide-react";
import { useProfileQuery, useUpdateNickname } from "@/entities/profile";
import { useProfileCard } from "../model/useProfileCard";

export function ProfileCard() {
  const { data: profile, isLoading } = useProfileQuery();
  const { levelRange, xpPercent, initial, formattedBalance } =
    useProfileCard(profile);
  const { mutate: updateNickname, isPending } = useUpdateNickname();

  const [editing, setEditing] = useState(false);
  const [nicknameInput, setNicknameInput] = useState("");

  function handleEdit() {
    setNicknameInput(profile?.nickname ?? "");
    setEditing(true);
  }

  function handleCancel() {
    setEditing(false);
  }

  function handleSave() {
    const trimmed = nicknameInput.trim();
    if (!trimmed || trimmed === profile?.nickname) {
      setEditing(false);
      return;
    }
    updateNickname(trimmed, { onSuccess: () => setEditing(false) });
  }

  if (isLoading || !profile) {
    return (
      <div className="flex h-full items-center justify-center pb-16">
        <p className="text-gray text-sm">Loading...</p>
      </div>
    );
  }

  const { progression } = profile;

  return (
    <div className="min-h-full bg-[#0f1419] pb-20 px-4 pt-4">
      <div className="flex flex-col gap-4 max-w-lg mx-auto">
        <div className="bg-[#0f1923] border border-border-color rounded-2xl p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative shrink-0">
              {profile.avatarUrl ? (
                <Image
                  src={profile.avatarUrl}
                  alt={profile.nickname}
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-green flex items-center justify-center text-dark text-2xl font-bold">
                  {initial}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="flex items-center gap-2 mb-1">
                  <input
                    className="bg-[#0f1419] border border-border-color rounded-lg px-3 py-1.5 text-light text-sm font-bold w-full focus:outline-none focus:border-green"
                    value={nicknameInput}
                    onChange={(e) => setNicknameInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSave();
                      if (e.key === "Escape") handleCancel();
                    }}
                    autoFocus
                    maxLength={32}
                  />
                  <button
                    onClick={handleSave}
                    disabled={isPending}
                    className="shrink-0 bg-green text-dark text-sm font-semibold px-3 py-1.5 rounded-lg disabled:opacity-50"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={isPending}
                    className="shrink-0 bg-[#1a2535] text-light text-sm font-semibold px-3 py-1.5 rounded-lg disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-light text-lg font-bold truncate">
                    {profile.nickname}
                  </p>
                  <button
                    onClick={handleEdit}
                    className="text-gray hover:text-light transition-colors shrink-0"
                  >
                    <Pencil size={14} />
                  </button>
                </div>
              )}
              <p className="text-gray text-sm truncate">{profile.email}</p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1.5">
                  <Trophy size={14} className="text-yellow-400" />
                  <span className="text-light text-xs">
                    Level {progression.level}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Flame size={14} className="text-orange-400" />
                  <span className="text-light text-xs">
                    {progression.dailyStreak} day streak
                  </span>
                </div>
              </div>

              {/* Balance — mobile only, below info */}
              <div className="mt-3 md:hidden">
                <p className="text-gray text-xs mb-1">Balance</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-green flex items-center justify-center text-dark text-xs font-bold shrink-0">
                    +
                  </span>
                  <span className="text-green font-bold text-base truncate">
                    {formattedBalance}
                  </span>
                </div>
              </div>
            </div>

            {/* Balance — desktop only, right column */}
            <div className="text-right shrink-0 hidden md:block">
              <p className="text-gray text-xs mb-1">Balance</p>
              <div className="flex items-center gap-1.5 justify-end">
                <span className="w-5 h-5 rounded-full bg-green flex items-center justify-center text-dark text-xs font-bold shrink-0">
                  +
                </span>
                <span className="text-green font-bold text-lg">
                  {formattedBalance}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-green" />
                <span className="text-light text-sm font-semibold">
                  Level {progression.level} Progress
                </span>
              </div>
              <span className="text-gray text-sm">
                {progression.xpIntoCurrentLevel} / {levelRange} XP
              </span>
            </div>
            <div className="h-[6px] bg-[#1a2535] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#a855f7]"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#0f1923] border border-border-color rounded-2xl p-4">
            <p className="text-gray text-sm mb-1">Total XP</p>
            <p className="text-light text-2xl font-bold">{progression.xp}</p>
          </div>
          <div className="bg-[#0f1923] border border-border-color rounded-2xl p-4">
            <p className="text-gray text-sm mb-1">Daily Streak</p>
            <div className="flex items-center gap-2">
              <Flame size={20} className="text-orange-400" />
              <p className="text-light text-2xl font-bold">
                {progression.dailyStreak}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
