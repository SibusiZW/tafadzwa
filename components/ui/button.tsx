import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonStyle = "primary" | "secondary" | "light" | "dark";

const styles: Record<ButtonStyle, string> = {
  primary: "bg-[var(--red)] text-white hover:bg-[var(--red-dark)]",
  secondary: "bg-[var(--blue)] text-white hover:bg-[var(--blue-dark)]",
  light: "bg-[var(--cream)] text-[var(--ink)] hover:bg-white",
  dark: "bg-[var(--ink)] text-white hover:bg-[var(--blue)]",
};

const base = "inline-flex min-h-12 items-center justify-center gap-2 border-2 border-[var(--ink)] px-5 py-3 text-sm font-extrabold tracking-wide shadow-[4px_4px_0_var(--ink)] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-0 disabled:hover:shadow-[4px_4px_0_var(--ink)]";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonStyle;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", className = "", children, ...props }: ButtonLinkProps) {
  return <Link href={href} className={`${base} ${styles[variant]} ${className}`} {...props}>{children}</Link>;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonStyle;
  children: ReactNode;
};

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  return <button className={`${base} ${styles[variant]} ${className}`} {...props}>{children}</button>;
}
