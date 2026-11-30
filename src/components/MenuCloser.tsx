"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Mega menus open on hover/focus (CSS only). After a link inside one is clicked, the pointer and focus are still
 * on the menu, so it would stay open on the new page. On every route change this drops focus and suppresses the
 * menus until the pointer leaves the header or enters a different top-level item.
 */
export function MenuCloser() {
  const pathname = usePathname();
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header[data-site-header]");
    if (!header) return;
    (document.activeElement as HTMLElement | null)?.blur?.();
    header.dataset.menusClosed = "";
    const reopen = () => { delete header.dataset.menusClosed; cleanup(); };
    const onOver = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("[data-nav-group]")) reopen(); };
    const cleanup = () => { header.removeEventListener("mouseleave", reopen); header.removeEventListener("mouseover", onOver); };
    // Start listening on the next frame so the click that caused navigation doesn't immediately reopen.
    const id = requestAnimationFrame(() => { header.addEventListener("mouseleave", reopen); header.addEventListener("mouseover", onOver); });
    return () => { cancelAnimationFrame(id); cleanup(); };
  }, [pathname]);
  return null;
}
