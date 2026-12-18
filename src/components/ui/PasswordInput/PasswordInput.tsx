"use client";
import * as React from "react";
import { Input, type InputProps } from "../Input/index.js";
import { IconButton } from "../IconButton/index.js";
import { Eye, EyeOff } from "lucide-react";
/** Reveal a password without changing its value. */
export const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(
  function PasswordInput(props, ref) {
    const [shown, set] = React.useState(false);
    return (
      <div className="fu-password">
        <Input {...props} ref={ref} type={shown ? "text" : "password"} />
        <IconButton
          disabled={props.disabled}
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => set(!shown)}
        >
          {shown ? <EyeOff size={18} /> : <Eye size={18} />}
        </IconButton>
      </div>
    );
  },
);
export type PasswordInputProps = React.ComponentPropsWithoutRef<
  typeof PasswordInput
>;
