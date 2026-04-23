"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button/button";
import { Input } from "@/shared/ui/input/input";

type UnlockDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
};

export function UnlockDialog({ open, onClose, onConfirm }: UnlockDialogProps) {
  const [reason, setReason] = useState("");

  if (!open) return null;

  const submit = () => {
    const normalized = reason.trim();
    if (!normalized) return;
    onConfirm(normalized);
    setReason("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4">
      <div className="w-full max-w-md rounded-xl border border-crm-border bg-crm-panel p-5 shadow-panel">
        <h3 className="text-base font-semibold">Unlock pricing</h3>
        <p className="mt-1 text-sm text-crm-text-muted">
          Укажи причину разблокировки (обязательно).
        </p>

        <div className="mt-4 space-y-2">
          <label className="text-sm font-medium text-crm-text">Reason</label>
          <Input
            placeholder="Например: согласовано с менеджером клиента"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit} disabled={!reason.trim()}>
            Confirm unlock
          </Button>
        </div>
      </div>
    </div>
  );
}