import { notFound } from "next/navigation";
import Link from "next/link";
import { use } from "react";
import DealCard from "@/components/DealCard";
import { getDealById, getRelatedDeals } from "@/data/deals";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deal = getDealById(id);
  if (!deal) return { title: "Deal Not Found - Deals Ki Dukan" };
  return {
    title: `${deal.title} - ${deal.discount} | Deals Ki Dukan`,
    description: deal.description.slice(0, 160),
  };
}

const platformColors: Record<string, string> = {
  amazon: "bg-amber-500 text-white",
  flipkart: "bg-blue-600 text-white",
  meesho: "bg-pink-500 text-white",
  ajio: "bg-purple-700 text-white",
  myntra: "bg-fuchsia-500 text-white",
  other: "bg-gray-600 text-white",
};

export default function DealDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const deal = getDealById(id);

  if (!deal) {
    notFound();
  }

  const relatedDeals = getRelatedDeals(id);

  return (
    <div className="min-h-screen">
      {/* Back nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/deals"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to All Deals
        </Link>
      </div>

      {/* Deal Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
            <img
              src={deal.image}
              alt={deal.title}
              className="w-full h-72 sm:h-96 lg:h-[500px] object-cover"
            />
            <div className="absolute top-4 left-4 bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
              {deal.discount}
            </div>
            <div className="absolute top-4 right-4">
              <span
                className={`text-sm font-semibold px-4 py-2 rounded-full uppercase shadow-lg ${platformColors[deal.platform]}`}
              >
                {deal.platform}
              </span>
            </div>
            {deal.isFeatured && (
              <div className="absolute bottom-4 left-4 bg-yellow-400 text-yellow-900 text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                Featured Deal
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Category */}
            <span className="text-sm font-medium text-red-600 uppercase tracking-wide mb-2">
              {deal.category.replace("-", " ")}
            </span>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              {deal.title}
            </h1>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-6">
              {deal.description}
            </p>

            {/* Price */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 mb-6 border border-red-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  {deal.price}
                </span>
                <span className="text-lg text-gray-400 line-through">
                  {deal.originalPrice}
                </span>
              </div>
              <p className="text-green-600 font-semibold text-sm">
                You save {deal.discount}
              </p>
            </div>

            {/* Coupon */}
            {deal.couponCode && (
              <div className="bg-green-50 border border-dashed border-green-300 rounded-xl p-4 mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs text-green-600 font-medium uppercase tracking-wide mb-1">
                    Coupon Code
                  </p>
                  <code className="text-xl font-bold text-green-700 tracking-wider">
                    {deal.couponCode}
                  </code>
                </div>
                <button
                  onClick={() =>
                    navigator.clipboard.writeText(deal.couponCode || "")
                  }
                  className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </button>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href={deal.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-red-200 hover:shadow-red-300 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Grab This Deal
              </a>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: deal.title,
                      text: `${deal.title} - ${deal.discount} OFF! Check out this amazing deal!`,
                      url: window.location.href,
                    });
                  }
                }}
                className="flex-shrink-0 inline-flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-6 py-3.5 rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Expires:{" "}
                <span className="font-medium text-gray-700">
                  {new Date(deal.expiryDate).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {deal.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Deals */}
        {relatedDeals.length > 0 && (
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
              Related Deals
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedDeals.map((d) => (
                <DealCard key={d.id} deal={d} />
              ))}
            </div>
          </div>
        )}

        {/* Join Channels */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="bg-gradient-to-r from-slate-800 via-slate-800 to-red-950 rounded-2xl p-8 sm:p-10 text-center text-white">
            <h2 className="text-xl sm:text-2xl font-bold mb-3">
              Get Instant Deal Alerts
            </h2>
            <p className="text-white/70 mb-6 max-w-md mx-auto">
              Join our channels and never miss an amazing deal again! We post
              deals daily.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://t.me/dealskidukan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-slate-800 font-semibold px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.87-1.25 4.79-2.08 5.76-2.48 2.74-1.14 3.3-1.34 3.68-1.34.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                </svg>
                Join Telegram Channel
              </a>
              <a
                href="https://whatsapp.com/channel/0029VbBpW458vd1Spywxq82I"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-green-700 font-semibold px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Join WhatsApp Channel
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}