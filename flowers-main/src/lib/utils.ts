import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// cn (className) utility function combines Tailwind CSS classes and resolves conflicts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
