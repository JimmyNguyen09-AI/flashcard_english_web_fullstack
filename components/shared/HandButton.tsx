import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
}

interface HandButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

function buttonClass(variant: "primary" | "secondary" | "ghost" = "primary") {
  return cn(
    "hand-button inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-lg leading-none transition-transform duration-100",
    variant === "secondary" && "hand-button-secondary",
    variant === "ghost" && "hand-button-ghost",
  );
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(buttonClass(variant), className)}>
      {children}
    </Link>
  );
}

export function HandButton({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: HandButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClass(variant), className)}
      {...props}
    >
      {children}
    </button>
  );
}
