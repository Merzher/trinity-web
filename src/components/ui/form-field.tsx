import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

export interface FormFieldProps {
  id?: string;
  label?: React.ReactNode;
  required?: boolean;
  helpText?: React.ReactNode;
  error?: React.ReactNode;
  className?: string;
  children: React.ReactElement;
}

function getChildId(child: React.ReactElement): string | undefined {
  const props = child.props as { id?: unknown };
  return typeof props.id === "string" ? props.id : undefined;
}

function mergeDescribedBy(existing: unknown, ids: string[]): string | undefined {
  const parts = [typeof existing === "string" ? existing : "", ...ids]
    .join(" ")
    .trim();
  return parts || undefined;
}

export function FormField({
  id,
  label,
  required = false,
  helpText,
  error,
  className,
  children,
}: FormFieldProps) {
  const generatedId = React.useId();
  const child = React.Children.only(children);
  const controlId = id ?? getChildId(child) ?? generatedId;
  const helpId = helpText ? `${controlId}-help` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean) as string[];
  const childProps = child.props as Record<string, unknown>;

  const control = React.cloneElement(child, {
    id: controlId,
    required: required || Boolean(childProps.required),
    "aria-invalid": error ? true : childProps["aria-invalid"],
    "aria-describedby": mergeDescribedBy(childProps["aria-describedby"], describedBy),
    hasError: error ? true : childProps.hasError,
  });

  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <Label htmlFor={controlId} required={required}>
          {label}
        </Label>
      ) : null}
      {control}
      {helpText ? (
        <p id={helpId} className="text-sm text-muted-foreground">
          {helpText}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
