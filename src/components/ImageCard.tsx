"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ImageItem {
  id: string;
  originalName: string;
  previewUrl: string;
  altText: string;
  seoFilename: string;
  status: "pending" | "processing" | "completed" | "error";
  createdAt: string;
  fileSize: number;
}

interface ImageCardProps {
  item: ImageItem;
  onUpdate: (id: string, updates: Partial<ImageItem>) => void;
  onDelete: (id: string) => void;
  onGenerate: (id: string) => void;
}

export function ImageCard({ item, onUpdate, onDelete, onGenerate }: ImageCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [localAltText, setLocalAltText] = useState(item.altText);

  const handleSave = () => {
    onUpdate(item.id, { altText: localAltText });
    setIsEditing(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6 transition-all hover:shadow-lg">
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 mb-4">
        <img
          src={item.previewUrl}
          alt={item.altText || "Preview"}
          className="w-full h-full object-cover"
        />
        {item.status === "processing" && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-medium mb-1">
            Original File
          </p>
          <p className="text-sm text-[var(--text-primary)] font-medium truncate">
            {item.originalName}
          </p>
          <p className="text-xs text-[var(--text-tertiary)]">
            {formatFileSize(item.fileSize)} • {new Date(item.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-medium mb-1">
            Alt Text
          </p>
          {isEditing ? (
            <textarea
              value={localAltText}
              onChange={(e) => setLocalAltText(e.target.value)}
              className="w-full text-sm p-2 border border-[var(--border-default)] rounded-md focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none resize-none"
              rows={3}
            />
          ) : (
            <p className="text-sm text-[var(--text-primary)] line-clamp-3">
              {item.altText || "No alt text generated yet"}
            </p>
          )}
        </div>

        <div>
          <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-medium mb-1">
            SEO Filename
          </p>
          <p className="text-sm text-[var(--text-primary)] font-mono bg-gray-50 px-2 py-1 rounded">
            {item.seoFilename || item.originalName}
          </p>
        </div>

        <div className="flex gap-2 pt-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="flex-1 bg-[var(--accent)] text-white text-sm font-medium py-2 rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setLocalAltText(item.altText);
                  setIsEditing(false);
                }}
                className="flex-1 bg-gray-100 text-[var(--text-primary)] text-sm font-medium py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onGenerate(item.id)}
                disabled={item.status === "processing"}
                className={cn(
                  "flex-1 bg-gradient-to-r from-orange-400 to-rose-400 text-white text-sm font-medium py-2 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all",
                  item.status === "processing" && "opacity-50 cursor-not-allowed"
                )}
              >
                {item.status === "processing" ? "Generating..." : "Generate"}
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 border border-[var(--border-default)] text-[var(--text-primary)] text-sm font-medium rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(item.id)}
                className="px-4 py-2 text-[var(--color-error)] text-sm font-medium rounded-lg hover:bg-red-50 transition-colors"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}