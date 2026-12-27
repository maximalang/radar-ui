"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

/**
 * Two-step inline confirmation for irreversible actions: the first click
 * arms the button (label swap, no navigation), the second one submits.
 * Arming resets after `resetMs` so a stray armed button never lingers.
 */
export function ConfirmSubmit(props: {
  idleLabel: string;
  confirmLabel: string;
  pendingLabel: string;
  className: string;
  confirmClassName?: string;
  name?: string;
  value?: string;
  resetMs?: number;
}) {
  const { pending } = useFormStatus();
  const [armed, setArmed] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetMs = props.resetMs ?? 6000;

  useEffect(() => {
    return () => {
      if (resetTimer.current != null) clearTimeout(resetTimer.current);
    };
  }, []);

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (!armed) {
      event.preventDefault();
      setArmed(true);
      if (resetTimer.current != null) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setArmed(false), resetMs);
    }
  }

  return (
    <button
      type="submit"
      className={armed && props.confirmClassName ? props.confirmClassName : props.className}
      name={props.name}
      value={props.value}
      disabled={pending}
      aria-live="polite"
      data-armed={armed || undefined}
      onClick={handleClick}
    >
      {pending
        ? props.pendingLabel
        : armed
          ? props.confirmLabel
          : props.idleLabel}
    </button>
  );
}
