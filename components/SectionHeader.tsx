import { ReactNode } from "react";

export default function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string | ReactNode;
  subtitle?: string | ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{title}</h2>
          {subtitle && <p className="text-sm sm:text-base text-gray-600">{subtitle}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}


