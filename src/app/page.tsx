"use client";

import { useState, useEffect, useCallback } from "react";
import { ImageCard } from "@/components/ImageCard";
import { UploadZone } from "@/components/UploadZone";
import { Toast } from "@/components/Toast";
import { StatsCard } from "@/components/StatsCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { askAI } from "@/lib/ai";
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

const initialItems: ImageItem[] = [
  {
    id: "1",
    originalName: "red-canvas-sneakers.jpg",
    previewUrl: "https://placehold.co/600x400/f97316/ffffff?text=Red+Sneakers",
    altText: "Red canvas sneakers with white rubber soles displayed on a light oak wooden surface, side profile view showing detailed white stitching and metal eyelets",
    seoFilename: "red-canvas-sneakers-white-soles-oak-wood.jpg",
    status: "completed",
    createdAt: "2024-03-15T10:30:00Z",
    fileSize: 2457600,
  },
  {
    id: "2",
    originalName: "ceramic-coffee-mug.jpg",
    previewUrl: "https://placehold.co/600x400/92400e/ffffff?text=Coffee+Mug",
    altText: "White ceramic coffee mug with minimalist handle filled with black coffee, sitting on a marble countertop with soft morning light casting gentle shadows",
    seoFilename: "white-ceramic-coffee-mug-marble-countertop.jpg",
    status: "completed",
    createdAt: "2024-03-14T14:20:00Z",
    fileSize: 1892000,
  },
  {
    id: "3",
    originalName: "mountain-sunset-landscape.jpg",
    previewUrl: "https://placehold.co/600x400/7c3aed/ffffff?text=Mountain+Sunset",
    altText: "Dramatic mountain landscape at golden hour with snow-capped peaks reflecting vibrant orange and purple sunset colors across alpine lake",
    seoFilename: "mountain-landscape-golden-hour-snow-peaks.jpg",
    status: "completed",
    createdAt: "2024-03-13T09:15:00Z",
    fileSize: 4200000,
  },
  {
    id: "4",
    originalName: "modern-office-meeting.jpg",
    previewUrl: "https://placehold.co/600x400/059669/ffffff?text=Office+Meeting",
    altText: "Diverse team of four professionals collaborating around a whiteboard in a modern glass-walled conference room with city skyline views",
    seoFilename: "diverse-team-collaborating-modern-conference-room.jpg",
    status: "completed",
    createdAt: "2024-03-12T16:45:00Z",
    fileSize: 3150000,
  },
  {
    id: "5",
    originalName: "vintage-leather-watch.jpg",
    previewUrl: "https://placehold.co/600x400/92400e/ffffff?text=Leather+Watch",
    altText: "Close-up of vintage brown leather watch strap with silver buckle, showing natural texture and aged patina details against dark background",
    seoFilename: "vintage-brown-leather-watch-strap-silver-buckle.jpg",
    status: "completed",
    createdAt: "2024-03-11T11:30:00Z",
    fileSize: 1560000,
  },
  {
    id: "6",
    originalName: "tropical-houseplant.jpg",
    previewUrl: "https://placehold.co/600x400/16a34a/ffffff?text=Houseplant",
    altText: "Lush green monstera deliciosa plant with distinctive split leaves in a white ceramic pot, placed against a neutral beige wall with natural lighting",
    seoFilename: "monstera-deliciosa-white-ceramic-pot-beige-wall.jpg",
    status: "completed",
    createdAt: "2024-03-10T13:20:00Z",
    fileSize: 2100000,
  },
  {
    id: "7",
    originalName: "artisan-sourdough-bread.jpg",
    previewUrl: "https://placehold.co/600x400/d97706/ffffff?text=Sourdough",
    altText: "Freshly baked artisan sourdough bread with golden crispy crust scored in diamond pattern, cooling on a wire rack with flour dusting visible",
    seoFilename: "artisan-sourdough-bread-golden-crust-wire-rack.jpg",
    status: "completed",
    createdAt: "2024-03-09T08:00:00Z",
    fileSize: 1890000,
  },
  {
    id: "8",
    originalName: "wireless-headphones.jpg",
    previewUrl: "https://placehold.co/600x400/374151/ffffff?text=Headphones",
    altText: "Sleek matte black over-ear wireless headphones with memory foam cushions and metallic accents, floating against a gradient gray studio background",
    seoFilename: "black-wireless-headphones-memory-foam-gray-background.jpg",
    status: "completed",
    createdAt: "2024-03-08T15:30:00Z",
    fileSize: 2621440,
  },
  {
    id: "9",
    originalName: "coastal-beach-waves.jpg",
    previewUrl: "https://placehold.co/600x400/0ea5e9/ffffff?text=Beach+Waves",
    altText: "Aerial view of turquoise ocean waves gently crashing on pristine white sand beach with palm tree shadows stretching across the shore",
    seoFilename: "aerial-turquoise-ocean-waves-white-sand-beach.jpg",
    status: "completed",
    createdAt: "2024-03-07T12:00:00Z",
    fileSize: 3670016,
  },
  {
    id: "10",
    originalName: "laptop-coffee-workspace.jpg",
    previewUrl: "https://placehold.co/600x400/4b5563/ffffff?text=Workspace",
    altText: "Minimalist workspace setup with MacBook Pro laptop, ceramic coffee cup, and small succulent plant arranged on clean white desk with natural lighting",
    seoFilename: "minimalist-workspace-macbook-coffee-succulent-white-desk.jpg",
    status: "completed",
    createdAt: "2024-03-06T09:45:00Z",
    fileSize: 1980000,
  },
  {
    id: "11",
    originalName: "trail-running-shoes.jpg",
    previewUrl: "https://placehold.co/600x400/65a30d/ffffff?text=Trail+Shoes",
    altText: "Trail running shoes with orange accents and mud splatters positioned on rocky mountain path, showing aggressive tread pattern and durable construction",
    seoFilename: "trail-running-shoes-mud-splatter-rocky-path.jpg",
    status: "completed",
    createdAt: "2024-03-05T14:15:00Z",
    fileSize: 2240000,
  },
  {
    id: "12",
    originalName: "fresh-vegetables-basket.jpg",
    previewUrl: "https://placehold.co/600x400/dc2626/ffffff?text=Vegetables",
    altText: "Woven wicker basket overflowing with colorful organic vegetables including ripe red tomatoes, yellow bell peppers, and dark leafy greens on rustic wooden table",
    seoFilename: "organic-vegetables-wicker-basket-rustic-wooden-table.jpg",
    status: "completed",
    createdAt: "2024-03-04T10:00:00Z",
    fileSize: 2800000,
  },
];

export default function Home() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [formErrors, setFormErrors] = useState<{ userName?: string }>({});

  useEffect(() => {
    const saved = localStorage.getItem("altTextImages");
    const savedDark = localStorage.getItem("darkMode");
    const savedUser = localStorage.getItem("userName");
    
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems(initialItems);
      }
    } else {
      setItems(initialItems);
    }
    
    if (savedDark) {
      setDarkMode(savedDark === "true");
    }
    
    if (savedUser) {
      setUserName(savedUser);
    }
    
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("altTextImages", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const filteredItems = items
    .filter((item) => {
      const query = searchQuery.toLowerCase();
      return (
        item.originalName.toLowerCase().includes(query) ||
        item.altText.toLowerCase().includes(query) ||
        item.seoFilename.toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === "name") {
        return a.originalName.localeCompare(b.originalName);
      }
      return 0;
    });

  const handleFilesDrop = useCallback((files: FileList) => {
    setIsGenerating(true);
    const newItems: ImageItem[] = [];
    
    Array.from(files).forEach((file, index) => {
      if (!file.type.startsWith("image/")) return;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const newItem: ImageItem = {
          id: Date.now().toString() + index,
          originalName: file.name,
          previewUrl: e.target?.result as string,
          altText: "",
          seoFilename: "",
          status: "pending",
          createdAt: new Date().toISOString(),
          fileSize: file.size,
        };
        newItems.push(newItem);
        
        if (newItems.length === Array.from(files).filter(f => f.type.startsWith("image/")).length) {
          setItems((prev) => [...newItems, ...prev]);
          setIsGenerating(false);
          setToast({ message: `Uploaded ${newItems.length} images successfully`, type: "success" });
        }
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const generateAltText = async (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;

    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "processing" } : i))
    );

    try {
      const prompt = `Generate descriptive alt text for an image file named "${item.originalName}". Describe what would likely be in this image including colors, objects, setting, and mood. Keep it under 150 characters for accessibility. Also suggest an SEO-optimized filename (kebab-case, descriptive). Return in format: ALT: [description] FILENAME: [suggested-filename.jpg]`;
      
      const result = await askAI(prompt, "You are an expert in accessibility and SEO optimization. Write concise, descriptive alt text that helps screen reader users understand image content.");
      
      const altMatch = result.match(/ALT:\s*(.+?)(?=FILENAME:|$)/i);
      const filenameMatch = result.match(/FILENAME:\s*(.+?)(?=\n|$)/i);
      
      const altText = altMatch ? altMatch[1].trim() : result.slice(0, 150);
      const seoFilename = filenameMatch 
        ? filenameMatch[1].trim() 
        : item.originalName.replace(/\.[^/.]+$/, "").replace(/[^a-z0-9]/gi, "-").toLowerCase() + ".jpg";

      setItems((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, altText, seoFilename, status: "completed" }
            : i
        )
      );
      setToast({ message: "Alt text generated successfully", type: "success" });
    } catch (error) {
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "error" } : i))
      );
      setToast({ message: "Failed to generate alt text", type: "error" });
    }
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setToast({ message: "Image removed from batch", type: "info" });
  };

  const updateItem = (id: string, updates: Partial<ImageItem>) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updates } : i))
    );
  };

  const exportCSV = () => {
    const csvContent = [
      ["Original Filename", "Alt Text", "SEO Optimized Filename", "Status", "Date"].join(","),
      ...items.map((item) => [
        `"${item.originalName}"`,
        `"${item.altText.replace(/"/g, '""')}"`,
        `"${item.seoFilename}"`,
        item.status,
        new Date(item.createdAt).toLocaleDateString(),
      ].join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `alt-text-export-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    setToast({ message: "CSV exported successfully", type: "success" });
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { userName?: string } = {};
    
    if (!userName.trim()) {
      errors.userName = "Display name is required";
    } else if (userName.length < 2) {
      errors.userName = "Name must be at least 2 characters";
    }
    
    setFormErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      localStorage.setItem("userName", userName);
      setToast({ message: "Settings saved successfully", type: "success" });
    }
  };

  const copyDataToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(items, null, 2));
    setToast({ message: "Data copied to clipboard", type: "success" });
  };

  const stats = {
    total: items.length,
    completed: items.filter((i) => i.status === "completed").length,
    pending: items.filter((i) => i.status === "pending").length,
    processing: items.filter((i) => i.status === "processing").length,
  };

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <nav className="sticky top-0 z-40 bg-[var(--bg-raised)]/80 backdrop-blur-md border-b border-[var(--border-default)]">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-orange-400 to-rose-400 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="font-bold text-lg text-[var(--text-primary)]">AltText Pro</span>
            </div>
            
            <div className="flex items-center gap-1">
              {["home", "dashboard", "settings"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    activeTab === tab
                      ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "home" && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                Batch Alt-Text Generator
              </h1>
              <p className="text-[var(--text-secondary)] max-w-lg mx-auto">
                Upload images in bulk and generate accurate, descriptive alt-text for accessibility compliance and SEO optimization
              </p>
            </div>

            <UploadZone onFilesDrop={handleFilesDrop} isProcessing={isGenerating} />

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search images..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-[var(--border-default)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none w-full sm:w-64"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] text-sm text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={exportCSV}
                  disabled={items.length === 0}
                  className="flex-1 sm:flex-none px-4 py-2 bg-[var(--bg-raised)] border border-[var(--border-default)] text-[var(--text-primary)] text-sm font-medium rounded-lg hover:bg-[var(--bg-hover)] transition-colors disabled:opacity-50"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => setItems([])}
                  disabled={items.length === 0}
                  className="flex-1 sm:flex-none px-4 py-2 text-[var(--color-error)] text-sm font-medium rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                  Clear All
                </button>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--bg-hover)] flex items-center justify-center">
                  <svg className="w-8 h-8 text-[var(--text-tertiary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-[var(--text-secondary)] mb-2">No images found</p>
                <p className="text-sm text-[var(--text-tertiary)]">
                  {searchQuery ? "Try adjusting your search" : "Upload your first batch of images to get started"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <ImageCard
                    key={item.id}
                    item={item}
                    onUpdate={updateItem}
                    onDelete={deleteItem}
                    onGenerate={generateAltText}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Dashboard</h2>
              <p className="text-[var(--text-secondary)]">Overview of your alt-text generation progress</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="Total Images"
                value={stats.total}
                subtitle="All time uploads"
                trend="neutral"
              />
              <StatsCard
                title="Completed"
                value={stats.completed}
                subtitle={`${completionRate}% completion rate`}
                trend={completionRate > 50 ? "up" : "neutral"}
              />
              <StatsCard
                title="Pending"
                value={stats.pending}
                subtitle="Awaiting generation"
                trend={stats.pending > 0 ? "down" : "neutral"}
              />
              <StatsCard
                title="Processing"
                value={stats.processing}
                subtitle="Currently analyzing"
                trend="neutral"
              />
            </div>

            <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Recent Activity</h3>
              {items.length === 0 ? (
                <p className="text-[var(--text-secondary)] text-center py-8">No activity yet</p>
              ) : (
                <div className="space-y-3">
                  {items.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-3 border-b border-[var(--border-default)] last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          item.status === "completed" && "bg-[var(--color-success)]",
                          item.status === "pending" && "bg-[var(--color-warning)]",
                          item.status === "processing" && "bg-[var(--accent)]",
                          item.status === "error" && "bg-[var(--color-error)]"
                        )} />
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">{item.originalName}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{new Date(item.createdAt).toLocaleString()}</p>
                        </div>
                      </div>
                      <span className={cn(
                        "text-xs font-medium px-2 py-1 rounded-full",
                        item.status === "completed" && "bg-green-100 text-green-700",
                        item.status === "pending" && "bg-yellow-100 text-yellow-700",
                        item.status === "processing" && "bg-orange-100 text-orange-700",
                        item.status === "error" && "bg-red-100 text-red-700"
                      )}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-8 max-w-2xl">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Settings</h2>
              <p className="text-[var(--text-secondary)]">Manage your preferences and account</p>
            </div>

            <form onSubmit={handleSettingsSubmit} className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Sarah Chen"
                  className={cn(
                    "w-full px-3 py-2 rounded-lg border bg-transparent text-sm focus:outline-none focus:ring-2 transition-all",
                    formErrors.userName
                      ? "border-[var(--color-error)] focus:ring-red-200"
                      : "border-[var(--border-default)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/20"
                  )}
                />
                {formErrors.userName && (
                  <p className="mt-1 text-sm text-[var(--color-error)]">{formErrors.userName}</p>
                )}
              </div>

              <div className="flex items-center justify-between py-4 border-t border-[var(--border-default)]">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">Dark Mode</p>
                  <p className="text-sm text-[var(--text-secondary)]">Toggle between light and dark themes</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    darkMode ? "bg-[var(--accent)]" : "bg-gray-200"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                      darkMode ? "translate-x-6" : "translate-x-1"
                    )}
                  />
                </button>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-orange-400 to-rose-400 text-white font-medium py-2.5 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  Save Settings
                </button>
                <button
                  type="button"
                  onClick={copyDataToClipboard}
                  className="px-4 py-2.5 border border-[var(--border-default)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                >
                  Export Data
                </button>
              </div>
            </form>

            <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Storage Usage</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">Images stored</span>
                  <span className="font-medium text-[var(--text-primary)]">{items.length} items</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-orange-400 to-rose-400 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(items.length * 2, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--text-tertiary)]">
                  Data is stored locally in your browser
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}