"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Deal } from "@/types/deal";
import { deals } from "@/data/deals";

export default function SearchBar({
  placeholder = "Search deals, products, brands...",
  large = false,
}: {
  placeholder?: string;
  large?: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [suggestions, setSuggestions] = useState<Deal[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleChange(val: string) {
    setQuery(val);
    if (val.length > 1) {
      const filtered = deals
        .filter(
          (d) =>
            d.title.toLowerCase().includes(val.toLowerCase()) ||
            d.category.toLowerCase().includes(val.toLowerCase()) ||
            d.tags.some((t) => t.toLowerCase().includes(val.toLowerCase()))
        )
        .slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShowSuggestions(false);
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    router.push(`/deals${params.toString() ? "?" + params.toString() : ""}`);
  }

  function selectSuggestion(deal: Deal) {
    setShowSuggestions(false);
    router.push(`/deals/${deal.id}`);
  }

  const inputClasses = large
    ? "w-full pl-12 pr-6 py-5 text-lg rounded-2xl"
    : "w-full pl-10 pr-4 py-3 text-sm rounded-xl";

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <svg
            className={`absolute left-4 ${
              large ? "top-5" : "top-3"
            } w-5 h-5 text-gray-400`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            placeholder={placeholder}
            className={`${inputClasses} bg-white border-2 border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 outline-none transition-all text-gray-900 placeholder-gray-400 shadow-sm`}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSuggestions([]);
                setShowSuggestions(false);
              }}
              className={`absolute right-4 ${
                large ? "top-5" : "top-3"
              } text-gray-400 hover:text-gray-600`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </form>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl border border-gray-200 shadow-xl z-50 overflow-hidden">
          {suggestions.map((deal) => (
            <button
              key={deal.id}
              onClick={() => selectSuggestion(deal)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-left"
            >
              <img
                src={deal.image}
                alt={deal.title}
                className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {deal.title}
                </p>
                <p className="text-xs text-gray-500">
                  {deal.category.replace("-", " ")} · {deal.discount}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}