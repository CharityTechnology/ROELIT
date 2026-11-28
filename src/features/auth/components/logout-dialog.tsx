"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function LogoutDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm?: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-sm gap-5 rounded-2xl p-5">
        <AlertDialogHeader className="space-y-1.5 text-left">
          <AlertDialogTitle className="text-sm font-semibold">
            Are you sure you want to logout?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[11px]">
            You&apos;ll need your password to sign back in. Unsaved changes will be lost.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="flex flex-col gap-2 sm:flex-row-reverse">
          <Button
            type="button"
            onClick={() => {
              onConfirm?.();
              onOpenChange(false);
            }}
            className="bg-destructive hover:bg-destructive/90 h-10 flex-1 rounded-full text-xs text-white"
          >
            Yes, log me out
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="h-10 flex-1 rounded-full text-xs max-sm:border-transparent max-sm:shadow-none"
          >
            No, stay signed in
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
