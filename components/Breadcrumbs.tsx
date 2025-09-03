"use client";

import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function Breadcrumbs({ items = [] as BreadcrumbItem[] }: { items?: BreadcrumbItem[] }) {
  if (!items || items.length === 0) return null;
  const lastIndex = items.length - 1;
  return (
    <div className="px-4 sm:px-6 py-2 bg-gray-50 border-t border-gray-100">
      <nav className="flex items-center space-x-2 text-sm">
        {items.map((item, idx) => {
          const isLast = idx === lastIndex;
          return (
            <div key={`${item.label}-${idx}`} className="flex items-center">
              {item.href && !isLast ? (
                <Link href={item.href} className="text-gray-500 hover:text-gray-700 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={`font-medium ${isLast ? "text-gray-900" : "text-gray-600"}`}>{item.label}</span>
              )}
              {!isLast && <span className="mx-2 text-gray-400">/</span>}
            </div>
          );
        })}
      </nav>
    </div>
  );
}


