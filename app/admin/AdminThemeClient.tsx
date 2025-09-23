"use client";
import { useEffect } from "react";

export default function AdminThemeClient() {
  useEffect(() => {
    try {
      // Add admin layout class on html and force light scheme
      document.documentElement.classList.add("admin-layout");
      document.documentElement.classList.remove("dark");
      document.documentElement.style.colorScheme = "light";
    } catch {}
  }, []);

  return null;
}
