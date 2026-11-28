"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** "Home" nav item with the active pill + underline shown on the home page. */
export function HomeLink() {
  const active = usePathname() === "/";
  return (
    <Link href="/" aria-current={active ? "page" : undefined} className={`relative rounded-lg px-2.5 py-2 text-sm font-semibold transition ${active ? "bg-sky/10 text-sky" : "text-txt hover:text-sky"}`}>
      Home
      {active && <span className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-sky" aria-hidden="true" />}
    </Link>
  );
}
