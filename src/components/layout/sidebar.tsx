"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

const defaultNavItems: NavItem[] = [
  { href: "/", label: "Overview", description: "Dashboard summary" },
  { href: "/deals", label: "Deals", description: "Escrow agreements" },
  { href: "/activity", label: "Activity", description: "Recent events" },
  { href: "/settings", label: "Settings", description: "Workspace preferences" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({
  items,
  onNavigate,
}: {
  items: NavItem[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className="flex flex-col gap-1">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group rounded-md px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <span className="block text-sm font-medium">{item.label}</span>
            {item.description ? (
              <span className="block text-xs text-muted-foreground group-hover:text-accent-foreground/80">
                {item.description}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function DesktopSidebar({
  items = defaultNavItems,
  className,
}: {
  items?: NavItem[];
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "hidden w-64 shrink-0 border-r border-border bg-card/50 md:flex md:flex-col",
        className,
      )}
    >
      <div className="px-4 py-5">
        <p className="px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Workspace
        </p>
        <div className="mt-3">
          <NavLinks items={items} />
        </div>
      </div>
      <div className="mt-auto border-t border-border px-4 py-4">
        <p className="px-3 text-xs text-muted-foreground">Trinity on Stellar</p>
      </div>
    </aside>
  );
}

export function MobileNavDrawer({
  items = defaultNavItems,
  title = "Trinity",
}: {
  items?: NavItem[];
  title?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen(true)}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </Button>

      {open ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            tabIndex={-1}
            ref={panelRef}
            className="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] flex-col border-r border-border bg-background shadow-xl outline-none"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2 font-semibold">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">
                  T
                </span>
                <span>{title}</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-4">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Workspace
              </p>
              <NavLinks items={items} onNavigate={() => setOpen(false)} />
            </div>
            <div className="border-t border-border px-4 py-4 text-xs text-muted-foreground">
              Milestone-based escrow on Stellar
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
