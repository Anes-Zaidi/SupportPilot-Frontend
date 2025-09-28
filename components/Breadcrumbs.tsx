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
    <nav className="flex items-center space-x-2 text-sm">
      {items.map((item, idx) => {
        const isLast = idx === lastIndex;
        return (
          <div key={`${item.label}-${idx}`} className="flex items-center">
            {item.href && !isLast ? (
              <Link href={item.href} className="text-slate-400 hover:text-blue-400 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={`font-medium ${isLast ? "text-white" : "text-slate-400"}`}>{item.label}</span>
            )}
            {!isLast && <span className="mx-2 text-slate-600">/</span>}
          </div>
        );
      })}
    </nav>
  );
}


