"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { ReactNode } from "react";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  trigger?: ReactNode;
}

/**
 * modal dialog wrapper around radix ui.
 * provides consistent styling and layout for all dialogs in the app.
 */
export default function Dialog({
  open,
  onOpenChange,
  title,
  children,
  trigger,
}: DialogProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {trigger && (
        <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      )}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <DialogPrimitive.Content className="text-white fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 bg-dark-2 border border-dark-10 rounded-lg max-w-lg w-full flex flex-col">
          {/* header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-dark-10">
            <DialogPrimitive.Title className="text-lg font-medium">
              {title}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close className="p-1 hover:bg-dark-4 rounded">
              <X size={18} />
            </DialogPrimitive.Close>
          </div>

          {/* content */}
          <div className="p-4 overflow-auto">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
