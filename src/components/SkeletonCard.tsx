"use client";

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6">
      <div className="aspect-video rounded-xl bg-gray-200 mb-4 skeleton" />
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4 skeleton" />
        <div className="h-3 bg-gray-200 rounded w-1/2 skeleton" />
        <div className="h-20 bg-gray-200 rounded w-full skeleton" />
        <div className="h-8 bg-gray-200 rounded w-full skeleton" />
      </div>
    </div>
  );
}