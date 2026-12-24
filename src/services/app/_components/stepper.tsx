"use client";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/lib/components/ui/button";

export function Stepper({
  label,
  count,
  max,
  disabled,
  onChange,
}: {
  label: string;
  count: number;
  max: number;
  disabled?: boolean;
  onChange(count: number): void;
}) {
  return (
    <div className="ha-stepper" role="group" aria-label={label}>
      <Button
        variant="plain"
        size="none"
        aria-label={`${label} 줄이기`}
        disabled={disabled || count <= 1}
        onClick={() => onChange(count - 1)}
      >
        <Minus />
      </Button>
      <output>{count}</output>
      <Button
        variant="plain"
        size="none"
        aria-label={`${label} 늘리기`}
        disabled={disabled || count >= Math.min(99, max)}
        onClick={() => onChange(count + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
