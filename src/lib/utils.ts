import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Gộp class Tailwind, xử lý xung đột (vd: "px-2" + "px-4" -> "px-4") */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Chuẩn hoá số điện thoại thành link tel: */
export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}
