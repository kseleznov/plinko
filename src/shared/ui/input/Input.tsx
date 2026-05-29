import { cn } from "@/shared/lib/cn";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "w-full py-[10px] px-[12px] bg-[#2626264D] text-light border border-border-color rounded-[8px] placeholder:text-gray",
        className,
      )}
      {...props}
    />
  );
}
