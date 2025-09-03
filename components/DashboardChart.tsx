"use client";
import { ChartDataPoint } from "../app/lib/types/types";
import { useTranslation } from "react-i18next";

interface DashboardChartProps {
  data: ChartDataPoint[];
}

export default function DashboardChart({ data }: DashboardChartProps) {
  const { t } = useTranslation();
  // Placeholder for a real chart (e.g., recharts, chart.js)
  return (
    <div className="bg-white rounded-lg shadow p-6 mt-6 w-full">
      <div className="font-semibold mb-2">{t("dashboardChartTitle")}</div>
      <div className="h-48 flex items-center justify-center text-gray-400">
        {/* Replace with real chart */}
        <span>Chart goes here (use recharts or chart.js for production)</span>
      </div>
    </div>
  );
}
