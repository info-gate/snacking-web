import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Tailwind className merge helper.
 * Usage: cn("bg-brand-red", condition && "text-white")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency (원)
 */
export function formatWon(amount: number): string {
  return amount.toLocaleString("ko-KR") + "원";
}

/**
 * Format date (YYYY.MM.DD)
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Generate quote code: Q-YYYYMMDD-XXXX
 */
export function generateQuoteCode(seq: number): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  return `Q-${ymd}-${String(seq).padStart(4, "0")}`;
}
