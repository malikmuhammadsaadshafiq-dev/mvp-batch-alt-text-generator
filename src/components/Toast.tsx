"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({ message, type = "info", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg",
        type === "success" && "bg-[var(--color-success)] text-white",
        type === "error" && "bg-[var(--color-error)] text-white",
        type === "info" && "bg-[var(--accent)] text-white"
      )}
      style={{
        animation: "slideIn 300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}