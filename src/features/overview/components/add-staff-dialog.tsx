"use client";

import * as React from "react";
import { ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/components/shared-components/form-field";
import { notifySuccess } from "@/components/shared-components/notify";

const roles = ["Operations/Support", "Finance", "Super Admin"];

type AddStaffDialogProps = {
  loading?: boolean;
  onSubmit?: (values: { fullName: string; email: string; role: string }) => void;
  onUndo?: () => void;
};

export function AddStaffDialog({ loading, onSubmit, onUndo }: AddStaffDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [role, setRole] = React.useState(roles[0]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const fullName = String(data.get("fullName"));
    const email = String(data.get("email"));

    onSubmit?.({ fullName, email, role });

    notifySuccess({
      title: "Invite sent",
      description: `${fullName} will get an email at ${email}.`,
      actionLabel: "Undo",
      onAction: onUndo,
    });

    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-10 rounded-xl text-xs">
          Add staff
          <Plus className="hidden size-4 lg:block" />
          <ChevronDown className="size-4 lg:hidden" />
        </Button>
      </DialogTrigger>

      <DialogContent className="top-auto bottom-0 max-w-none translate-y-0 gap-6 rounded-t-3xl rounded-b-none p-6 sm:top-1/2 sm:bottom-auto sm:max-w-md sm:-translate-y-1/2 sm:rounded-3xl">
        <DialogHeader className="space-y-2 text-left">
          <DialogTitle className="text-base font-semibold">Add a staff member</DialogTitle>
          <DialogDescription className="text-xs">
            They&apos;ll get an email invite to set up their account. Invites expire in 7 days.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Full name" htmlFor="fullName">
              <Input id="fullName" name="fullName" required />
            </FormField>
            <FormField label="Work email" htmlFor="email">
              <Input id="email" name="email" type="email" required />
            </FormField>
          </div>

          <FormField label="Role" htmlFor="role">
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger
                id="role"
                className="bg-muted h-12 w-full rounded-xl border-transparent text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="h-11 rounded-full"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="h-11 rounded-full">
              {loading ? "Sending..." : "Send invite"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
