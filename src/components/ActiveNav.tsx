"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { resolveActiveGroup, type NavIndex } from "@/lib/nav-active";

/** Marks exactly one top-level header menu as active ([data-nav-group] → data-active) for the current page. */
export function ActiveNav({ index }: { index: NavIndex }) {
  const path = usePathname();
  useEffect(() => {
    const active = resolveActiveGroup(path, index);
    document.querySelectorAll<HTMLElement>("[data-nav-group]").forEach((el) => {
      if (el.dataset.navGroup === active) el.dataset.active = "true"; else delete el.dataset.active;
    });
  }, [path, index]);
  return null;
}
