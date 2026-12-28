"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Side = "top" | "bottom" | "left" | "right";

interface TooltipContextValue {
  open: boolean;
  show: () => void;
  hide: () => void;
  id: string;
}

const TooltipContext = React.createContext<TooltipContextValue | undefined>(undefined);

function useTooltip() {
  const ctx = React.useContext(TooltipContext);
  if (!ctx) throw new Error("Tooltip components must be used within <Tooltip>");
  return ctx;
}

export function Tooltip({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const show = React.useCallback(() => setOpen(true), []);
  const hide = React.useCallback(() => setOpen(false), []);
  return (
    <TooltipContext.Provider value={{ open, show, hide, id }}>
      <span className="relative inline-flex">{children}</span>
    </TooltipContext.Provider>
  );
}

export function TooltipTrigger({
  children,
  asChild = false,
}: {
  children: React.ReactElement;
  asChild?: boolean;
}) {
  const { show, hide, id } = useTooltip();
  const child = React.Children.only(children) as React.ReactElement<any>;
  const props = {
    onMouseEnter: (e: React.MouseEvent) => { child.props.onMouseEnter?.(e); show(); },
    onMouseLeave: (e: React.MouseEvent) => { child.props.onMouseLeave?.(e); hide(); },
    onFocus: (e: React.FocusEvent) => { child.props.onFocus?.(e); show(); },
    onBlur: (e: React.FocusEvent) => { child.props.onBlur?.(e); hide(); },
    "aria-describedby": id,
  };
  if (asChild) return React.cloneElement(child, props);
  return <span {...props}>{children}</span>;
}

const sideClasses: Record<Side, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

export function TooltipContent({
  children,
  side = "top",
  className,
}: {
  children: React.ReactNode;
  side?: Side;
  className?: string;
}) {
  const { open, id } = useTooltip();
  return (
    <span
      id={id}
      role="tooltip"
      aria-hidden={!open}
      className={cn(
        "pointer-events-none absolute z-50 w-max max-w-xs rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background shadow-sm transition-opacity duration-150",
        sideClasses[side],
        open ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {children}
    </span>
  );
}
