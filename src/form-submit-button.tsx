"use client";

import { useFormStatus } from "react-dom";
import type { CSSProperties, ReactNode } from "react";

export function FormSubmitButton(props: {
  idleLabel: ReactNode;
  pendingLabel: ReactNode;
  style?: CSSProperties;
  className?: string;
  disabled?: boolean;
  /** Submit-button name/value pair, so one form can offer several intents. */
  name?: string;
  value?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={props.className}
      style={props.style}
      name={props.name}
      value={props.value}
      disabled={props.disabled || pending}
    >
      {pending ? props.pendingLabel : props.idleLabel}
    </button>
  );
}
