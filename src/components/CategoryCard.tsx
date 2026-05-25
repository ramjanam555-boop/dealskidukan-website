import Link from "next/link";
import { CategoryInfo } from "@/types/deal";

export default function CategoryCard({ category }: { category: CategoryInfo }) {
  return (
    <Link
      href={`/deals?category=${category.slug}`}
      className="group flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-red-200 hover:-translate-y-1 transition-all duration-300"
    >
      <span className="text-gray-400 group-hover:text-red-500 group-hover:scale-125 transition-all duration-300">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          {category.icon === "electronics" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          )}
          {category.icon === "fashion" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          )}
          {category.icon === "home" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          )}
          {category.icon === "beauty" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          )}
          {category.icon === "games" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          )}
          {category.icon === "sports" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M9 9l3 3m0 0l-3 3m3-3h6" />
          )}
          {category.icon === "books" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          )}
          {category.icon === "groceries" && (
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          )}
        </svg>
      </span>
      <h3 className="text-sm font-semibold text-gray-800 text-center group-hover:text-red-600 transition-colors">
        {category.name}
      </h3>
      <span className="text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
        {category.count} deals
      </span>
    </Link>
  );
}