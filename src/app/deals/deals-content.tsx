"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import DealCard from "@/components/DealCard";
import SearchBarWrapper from "@/components/SearchBarWrapper";
import { deals, categories } from "@/data/deals";

export default function DealsContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "";
  const tagParam = searchParams.get("tag") || "";

  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [activePlatform, setActivePlatform] = useState("all");
  const [activeTag, setActiveTag] = useState(tagParam);

  const effectiveCategory = categoryParam || activeCategory;
  const effectiveTag = tagParam || activeTag;

  const filteredDeals = useMemo(() => {
    let result = deals;

    if (effectiveCategory) {
      result = result.filter((d) => d.category === effectiveCategory);
    }

    if (effectiveTag) {
      result = result.filter((d) => d.tags.includes(effectiveTag));
    }

    if (activePlatform !== "all") {
      result = result.filter((d) => d.platform === activePlatform);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return result;
  }, [effectiveCategory, effectiveTag, activePlatform, searchQuery]);

  const platforms = ["all", "amazon", "flipkart", "myntra", "ajio", "meesho"];

  function toggleCategory(slug: string) {
    setActiveCategory((prev) => (prev === slug ? "" : slug));
  }

  function getTagLabel(tag: string): string {
    switch (tag) {
      case "today": return "Today&rsquo;s Deals";
      case "loot": return "Loot Deals";
      case "flight": return "Flight Deals";
      default: return tag;
    }
  }

  function getTagDescription(tag: string): string {
    switch (tag) {
      case "today": return "Fresh deals updated today — grab them before they expire!";
      case "loot": return "Massive discounts and limited-time steals you can&rsquo;t afford to miss!";
      case "flight": return "Cheapest flight tickets and travel deals to your favorite destinations!";
      default: return "";
    }
  }

  const headerTitle = effectiveTag ? getTagLabel(effectiveTag) : "All Deals";
  const headerDesc = effectiveTag
    ? getTagDescription(effectiveTag)
    : "Browse, search, and filter through all active deals";

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
            {headerTitle}
          </h1>
          <p className="text-white/70 mb-6">
            {headerDesc}
          </p>
          <SearchBarWrapper placeholder="Filter deals by name, brand, or keyword..." />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Deal Type Pills (Today, Loot) */}
          <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-hide border-b border-gray-50">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex-shrink-0 mr-1">
              Deal Type:
            </span>
            <button
              onClick={() => setActiveTag("")}
              className={`flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full transition-all ${
                effectiveTag === ""
                  ? "bg-red-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All Deals
            </button>
            <button
              onClick={() => setActiveTag(effectiveTag === "today" ? "" : "today")}
              className={`flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                effectiveTag === "today"
                  ? "bg-red-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Today&rsquo;s Deals
            </button>
            <button
              onClick={() => setActiveTag(effectiveTag === "loot" ? "" : "loot")}
              className={`flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                effectiveTag === "loot"
                  ? "bg-red-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
              </svg>
              Loot Deals
            </button>
            <button
              onClick={() => setActiveTag(effectiveTag === "flight" ? "" : "flight")}
              className={`flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                effectiveTag === "flight"
                  ? "bg-red-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Flight Deals
            </button>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-hide">
            <button
              onClick={() => setActiveCategory("")}
              className={`flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all ${
                effectiveCategory === ""
                  ? "bg-red-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => toggleCategory(cat.slug)}
                className={`flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    effectiveCategory === cat.slug
                      ? "bg-red-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Platform Filters */}
          <div className="flex items-center gap-2 overflow-x-auto py-2 border-t border-gray-50">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex-shrink-0">
              Platform:
            </span>
            {platforms.map((p) => (
              <button
                key={p}
                onClick={() => setActivePlatform(p)}
                className={`flex-shrink-0 px-3 py-1 text-xs font-medium rounded-full transition-all ${
                  activePlatform === p
                    ? "bg-gray-800 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {p === "all" ? "All" : p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredDeals.length}
            </span>{" "}
            {filteredDeals.length === 1 ? "deal" : "deals"}
            {effectiveTag && (
                <>
                  {" "}
                  in <span className="text-red-600">{getTagLabel(effectiveTag)}</span>
                </>
              )}
              {searchQuery && (
                <>
                  {" "}
                  for &ldquo;<span className="text-red-600">{searchQuery}</span>&rdquo;
                </>
              )}
            </p>
            {(effectiveCategory || effectiveTag || activePlatform !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  setActiveCategory("");
                  setActiveTag("");
                  setActivePlatform("all");
                }}
                className="text-xs text-red-600 hover:text-red-700 font-medium"
              >
                Clear all filters &times;
              </button>
          )}
        </div>

        {/* Deals Grid */}
        {filteredDeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="mb-4">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No deals found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters to find what you&rsquo;re
              looking for.
            </p>
            <button
              onClick={() => {
                setActiveCategory("");
                setActiveTag("");
                setActivePlatform("all");
              }}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-xl transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
          <p className="text-gray-600 mb-4">
            Want deals delivered instantly to your phone?
          </p>
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://t.me/dealskidukan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.87-1.25 4.79-2.08 5.76-2.48 2.74-1.14 3.3-1.34 3.68-1.34.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
              </svg>
              Telegram
            </a>
            <a
              href="https://whatsapp.com/channel/0029VbBpW458vd1Spywxq82I"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}