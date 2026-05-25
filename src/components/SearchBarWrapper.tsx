"use client";

import { Suspense } from "react";
import SearchBar from "./SearchBar";

export default function SearchBarWrapper({
  large,
  placeholder,
}: {
  large?: boolean;
  placeholder?: string;
}) {
  return (
    <Suspense
      fallback={
        <div className="w-full">
          <div
            className={`bg-white border-2 border-gray-200 rounded-2xl animate-pulse ${
              large ? "h-[62px]" : "h-[46px]"
            }`}
          />
        </div>
      }
    >
      <SearchBar large={large} placeholder={placeholder} />
    </Suspense>
  );
}