"use client";
import { Business } from "@/app/lib/types/types";
import { FaBuilding, FaGoogleDrive, FaFacebook, FaCalendar, FaEye, FaCog } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Link from "next/link";

interface BusinessCardProps {
  business: Business;
  onRefresh: () => void;
}

export default function BusinessCard({ business, onRefresh }: BusinessCardProps) {
  const { t } = useTranslation();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <FaBuilding className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{business.name}</h3>
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(business.status)}`}>
              {t(business.status)}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/business/${business.id}`}
            className="p-2 text-gray-400 hover:text-blue-600 transition"
            title={t("viewDetails")}
          >
            <FaEye className="w-4 h-4" />
          </Link>
          <Link
            href={`/business/${business.id}/settings`}
            className="p-2 text-gray-400 hover:text-gray-600 transition"
            title={t("settings")}
          >
            <FaCog className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {business.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {business.description}
        </p>
      )}

      <div className="space-y-3 mb-4">
        {/* Google Sheets Integration */}
        <div className="flex items-center gap-2">
          <FaGoogleDrive className={`w-4 h-4 ${business.google_sheets_url ? 'text-green-600' : 'text-gray-400'}`} />
          <span className="text-sm text-gray-600">
            {business.google_sheets_url ? (
              <a
                href={business.google_sheets_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {t("googleSheetsConnected")}
              </a>
            ) : (
              t("googleSheetsNotConnected")
            )}
          </span>
        </div>

        {/* Facebook Integration */}
        <div className="flex items-center gap-2">
          <FaFacebook className={`w-4 h-4 ${business.facebook_page_id ? 'text-blue-600' : 'text-gray-400'}`} />
          <span className="text-sm text-gray-600">
            {business.facebook_page_id ? (
              <span className="text-blue-600">
                {business.facebook_page_name || t("facebookConnected")}
              </span>
            ) : (
              t("facebookNotConnected")
            )}
          </span>
        </div>

        {/* Creation Date */}
        <div className="flex items-center gap-2">
          <FaCalendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">
            {t("createdOn")}: {formatDate(business.created_at)}
          </span>
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t border-gray-100">
        <Link
          href={`/business/${business.id}`}
          className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition text-center"
        >
          {t("viewDashboard")}
        </Link>
        <Link
          href={`/business/${business.id}/integrations`}
          className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50 transition text-center"
        >
          {t("manageIntegrations")}
        </Link>
      </div>
    </div>
  );
} 