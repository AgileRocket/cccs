import Link from "next/link";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface CTAButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CTAButton({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  ...props
}: CTAButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200";

  const variants = {
    primary: "bg-cccs-purple-primary text-white hover:bg-cccs-purple-accent hover:shadow-lg",
    secondary: "bg-cccs-purple-accent text-white hover:bg-cccs-purple-primary hover:shadow-lg",
    outline: "border-2 border-cccs-purple-primary text-cccs-purple-primary hover:bg-cccs-purple-primary hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const buttonClasses = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  );
}
