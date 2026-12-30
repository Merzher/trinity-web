import * as React from "react";
import Link from "next/link";
import { DesktopSidebar, MobileNavDrawer } from "./sidebar";

export function AppShellWithSidebar({
  children,
  title = "Trinity",
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <MobileNavDrawer title={title} />
            <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight">
              <span className="hidden h-8 w-8 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground md:inline-flex">
                T
              </span>
              <span>{title}</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/deals/new"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              New deal
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl">
        <DesktopSidebar />
        <main id="main-content" className="flex min-w-0 flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
