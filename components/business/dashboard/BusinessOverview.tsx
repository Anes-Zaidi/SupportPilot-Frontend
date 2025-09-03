"use client";

import { FaBuilding, FaCalendar, FaCog, FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import { Card } from "../shared";
import type { Business } from "@/app/lib/types/types";

interface BusinessOverviewProps {
  business: Business;
}

export default function BusinessOverview({ business }: BusinessOverviewProps) {
  return (
    <Card className="mb-8">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        {/* Business Info */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <FaBuilding className="text-blue-600 w-8 h-8" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{business.name}</h2>
            <p className="text-gray-600">Business Dashboard</p>
          </div>
        </div>

        {/* Action Button */}
        <Link
          href={`/my-businesses/dashboard/${business.id}`}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium whitespace-nowrap"
        >
          <span>Go to Dashboard</span>
          <FaArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="font-semibold text-gray-900">Active</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FaCalendar className="text-blue-600 w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Created</p>
              <p className="font-semibold text-gray-900">
                {new Date(business.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FaCog className="text-purple-600 w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Business ID</p>
              <p className="font-semibold text-gray-900 font-mono text-sm">#{business.id}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
