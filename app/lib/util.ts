import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function getFallback(str: string | null ): string {
    str ?  str.trim() : str = "?";
    if (str?.length) {
      return str
            .split(" ", 2)
            .map((word) => word[0])
            .join("")
            .toUpperCase()
    }
    return str; 
  }
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
  }
