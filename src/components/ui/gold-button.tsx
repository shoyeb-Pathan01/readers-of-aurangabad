import { cn } from "@/lib/utils"

export function GoldButton({ children, className, variant = "primary", size = "md", ...props }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "wax"; size?: "sm" | "md" | "lg" }) {
  return (
    <button className={cn("ll-action", variant !== "primary" && `ll-action-${variant}`, size === "lg" && "px-6", className)} {...props}>
      {children}
    </button>
  )
}
