"use client";

import { useAuth } from "@/features/auth";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Error } from "@/shared/ui/error";
import { BUTTON_TEXT, NAVIGATION_TEXT, LINK_TEXT } from "../model/constants";
import { useRouter } from "next/navigation";
import { LoadingIcon } from "@/shared/ui/LoadingIcon";
import Image from "next/image";

export function AuthForm({ type }: { type: "sign-in" | "sign-up" }) {
  const { errors, register, onSubmit, isLoading } = useAuth({ type });
  const router = useRouter();

  function onLinkClick() {
    if (type === "sign-in") {
      router.push("/auth/sign-up");
    } else {
      router.push("/auth/sign-in");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-[450px] bg-[#1A1F2ECC] rounded-[16px] border border-border-color p-[30px]"
    >
      <div className="flex flex-col items-center">
        <Image
          src="/logo.svg"
          alt="logo icon"
          width={60}
          height={60}
          priority
        />
        <h1 className="text-[30px] font-bold text-light">Plinko</h1>
        <span className="text-gray text-[16px] mb-[32px]">Welcome back!</span>
      </div>

      <div className="flex flex-col gap-[8px] mb-[16px]">
        <label className="text-light" htmlFor="email">
          Email
        </label>
        <Input
          id="email"
          placeholder="your@email.com"
          type="email"
          {...register("email")}
        />
        {errors.email && <Error message={errors.email.message} />}
      </div>

      <div className="flex flex-col gap-[8px] mb-[16px]">
        <label className="text-light" htmlFor="password">
          Password
        </label>
        <Input
          id="password"
          placeholder="******"
          type="password"
          {...register("password")}
        />
        <span className="text-gray">
          At least 8 characters with a letter and digit
        </span>
        {errors.password && <Error message={errors.password.message} />}
      </div>

      <Button
        className="mb-[30px]"
        variant="auth"
        type="submit"
        disabled={isLoading}
      >
        {isLoading && <LoadingIcon />}
        {BUTTON_TEXT[type]}
      </Button>

      <div className="flex gap-[4px] justify-center">
        <span className="text-gray">{NAVIGATION_TEXT[type]}</span>
        <Button type="button" onClick={onLinkClick} variant="link">
          {LINK_TEXT[type]}
        </Button>
      </div>
    </form>
  );
}
