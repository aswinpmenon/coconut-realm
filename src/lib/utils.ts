import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolve a path in /public against Vite's base URL so assets load correctly
 * whether the app is served from "/" or a subpath like "/coconut-realm/".
 */
export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
