import Link from "next/link";
import { Deal } from "@/types/deal";

const platformColors: Record<string, string> = {
  amazon: "bg-amber-500 text-white",
  flipkart: "bg-blue-600 text-white",
  meesho: "bg-pink-500 text-white",
  ajio: "bg-purple-700 text-white",
  myntra: "bg-fuchsia-500 text-white",
  other: "bg-gray-600 text-white",
};

export default function DealCard({ deal }: { deal: Deal }) {
  return (
    <Link
      href={`/deals/${deal.id}`}
      className="group block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={deal.image}
          alt={deal.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          {deal.discount}
        </div>
        {/* Platform Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase ${platformColors[deal.platform]}`}
          >
            {deal.platform}
          </span>
        </div>
        {/* Featured Badge */}
        {deal.isFeatured && (
          <div className="absolute bottom-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1.5 rounded-full shadow">
            Hot Deal
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category */}
        <span className="text-xs font-medium text-red-600 uppercase tracking-wide mb-1">
          {deal.category.replace("-", " ")}
        </span>

        {/* Title */}
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 leading-snug mb-3 group-hover:text-red-600 transition-colors">
          {deal.title}
        </h3>

        {/* Price */}
        <div className="mt-auto flex items-center gap-2 flex-wrap">
          <span className="text-lg sm:text-xl font-bold text-gray-900">
            {deal.price}
          </span>
          <span className="text-sm text-gray-400 line-through">
            {deal.originalPrice}
          </span>
        </div>

        {/* Coupon */}
        {deal.couponCode && (
          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-[10px] text-green-700 font-medium uppercase tracking-wide">Code:</span>
            <code className="text-xs bg-green-50 text-green-700 border border-dashed border-green-300 px-2 py-0.5 rounded font-mono">
              {deal.couponCode}
            </code>
          </div>
        )}

        {/* Expiry */}
        <div className="mt-3 text-[11px] text-gray-400 flex items-center gap-1">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Expires: {new Date(deal.expiryDate).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
      </div>
    </Link>
  );
}