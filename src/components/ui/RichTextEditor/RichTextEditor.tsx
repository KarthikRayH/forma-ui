"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Button } from "../Button/index.js";
/** Edit rich text with a controlled HTML value and formatting controls. */
export const RichTextEditor = React.forwardRef<
  HTMLDivElement,
  Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (html: string) => void;
    readOnly?: boolean;
    label?: string;
  }
>(function RichTextEditor(
  {
    value,
    defaultValue = "",
    onValueChange,
    readOnly = false,
    label = "Editor",
    className,
    ...props
  },
  ref,
) {
  const editor = useEditor({
    extensions: [StarterKit],
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    editable: !readOnly,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-label": label,
        "aria-multiline": "true",
      },
    },
    content: value ?? defaultValue,
    onUpdate: ({ editor: e }) => onValueChange?.(e.getHTML()),
  });
  React.useEffect(() => {
    if (editor && value !== undefined && editor.getHTML() !== value)
      editor.commands.setContent(value, { emitUpdate: false });
  }, [value, editor]);
  React.useEffect(() => {
    editor?.setEditable(!readOnly, false);
  }, [editor, readOnly]);
  return (
    <div {...props} ref={ref} className={cn("fu-editor fu-card", className)}>
      {!readOnly && editor && (
        <div className="fu-group">
          <Button
            variant="ghost"
            aria-pressed={editor.isActive("bold")}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            Bold
          </Button>
          <Button
            variant="ghost"
            aria-pressed={editor.isActive("italic")}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            Italic
          </Button>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
});
export type RichTextEditorProps = React.ComponentPropsWithoutRef<
  typeof RichTextEditor
>;
