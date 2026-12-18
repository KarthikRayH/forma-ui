"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Upload } from "lucide-react";
/** Drop or select files using the browser file picker. */
export const FileUpload = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    onFiles?: (files: File[]) => void;
  }
>(function FileUpload(
  { onFiles, onChange, className, children, ...props },
  ref,
) {
  const [files, set] = React.useState<File[]>([]);
  return (
    <label className={cn("fu-upload", className)}>
      <Upload size={20} />
      {children ?? "Drop files or click to upload"}
      <input
        {...props}
        ref={ref}
        type="file"
        onChange={(e) => {
          const list = Array.from(e.target.files ?? []);
          set(list);
          onFiles?.(list);
          onChange?.(e);
        }}
      />
      <span aria-live="polite">{files.map((f) => f.name).join(", ")}</span>
    </label>
  );
});
export type FileUploadProps = React.ComponentPropsWithoutRef<typeof FileUpload>;
