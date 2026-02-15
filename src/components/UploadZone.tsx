"use client";

import { useCallback } from "react";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onFilesDrop: (files: FileList) => void;
  isProcessing?: boolean;
}

export function UploadZone({ onFilesDrop, isProcessing }: UploadZoneProps) {
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        onFilesDrop(e.dataTransfer.files);
      }
    },
    [onFilesDrop]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesDrop(e.target.files);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={cn(
        "border-2 border-dashed border-[var(--border-default)] rounded-xl p-12",
        "bg-[var(--bg-raised)] hover:bg-[var(--bg-hover)] transition-colors duration-200",
        "flex flex-col items-center justify-center text-center",
        isProcessing && "opacity-50 pointer-events-none"
      )}
    >
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleInputChange}
        className="hidden"
        id="file-upload"
        disabled={isProcessing}
      />
      <label htmlFor="file-upload" className="cursor-pointer w-full flex flex-col items-center">
        <div className="w-12 h-12 mb-4 rounded-full bg-[var(--accent)]/10 flex items-center justify-center">
          <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-[var(--text-primary)] font-medium mb-1">
          {isProcessing ? "Processing..." : "Drop images here or click to upload"}
        </p>
        <p className="text-[var(--text-secondary)] text-sm">
          Supports JPG, PNG, WebP up to 10MB each
        </p>
      </label>
    </div>
  );
}