import { Suspense } from "react";
import DealsContent from "./deals-content";

export const dynamic = "force-static";

export default function DealsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500">Loading deals...</p>
          </div>
        </div>
      }
    >
      <DealsContent />
    </Suspense>
  );
}