"use client";

import { useEffect, useState } from "react";
import { FaBuilding, FaPlus } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { getCurrentSupabaseUser } from "../../lib/session";
import { getUserBusinesses } from "../../lib/api";
import BusinessCreationModal from "../../../components/BusinessCreationModal";
import { 
  BusinessLayout, 
  Card, 
  EmptyState, 
  LoadingSpinner, 
  Button,
  BusinessOverview,
  QuickActions
} from "@/components/business";
import type { Tables } from "../../lib/database.types";
import type { User } from "@supabase/supabase-js";

export type Business = Tables<"business">;

export default function MyBusinessesPage() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    loadUserAndBusiness();
  }, []);

  const loadUserAndBusiness = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Load current user
      const user = await getCurrentSupabaseUser();
      if (user) {
        setUser(user);
        // Load user's businesses
        const businessesResponse = await getUserBusinesses(user.id);
        if (businessesResponse.success && businessesResponse.data) {
          const businesses = businessesResponse.data as Business[];
          // Take only the first business (one business per user)
          if (businesses.length > 0) {
            setBusiness(businesses[0]);
          }
        } else {
          setError(businessesResponse.error || "Failed to load business");
        }
      } else {
        setError("Failed to load user");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBusinessCreated = () => {
    loadUserAndBusiness(); // Refresh the business
    setIsModalOpen(false);
  };

  // Not authenticated
  if (!user && !isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaBuilding className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome to AceKya AI
          </h2>
          <p className="text-gray-600 mb-6">
            Sign in to manage your business and AI assistant
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <BusinessLayout
      title="My Business"
      subtitle="Manage your business operations and AI assistant"
      breadcrumbs={[{ label: "My Business" }]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Loading State */}
        {isLoading && (
          <Card className="text-center py-12">
            <LoadingSpinner size="lg" text="Loading your business..." />
          </Card>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <Card className="border-red-200 bg-red-50">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 text-red-600 mt-0.5">⚠</div>
              <div className="flex-1">
                <h3 className="font-medium text-red-800 mb-1">Error Loading Business</h3>
                <p className="text-red-600 text-sm mb-3">{error}</p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={loadUserAndBusiness}
                >
                  Try Again
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* No Business State */}
        {!business && !isLoading && !error && (
          <Card>
            <EmptyState
              icon={<FaBuilding />}
              title="Create Your Business"
              description="Get started by setting up your business profile. You'll be able to manage products, configure your AI assistant, and connect integrations."
              action={
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setIsModalOpen(true)}
                  icon={<FaPlus />}
                >
                  Create Your Business
                </Button>
              }
            />
          </Card>
        )}

        {/* Business Content */}
        {business && !isLoading && (
          <>
            {/* Business Overview */}
            <BusinessOverview business={business} />
            {/* Quick Actions */}
{/* 
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Quick Actions
              </h2>
              <QuickActions businessId={business.id} />
            </div> */}

            {/* Recent Activity */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Business created successfully</p>
                    <p className="text-xs text-gray-500">
                      {new Date(business.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-center py-6 text-gray-500 text-sm">
                  More activity will appear here as you use the platform
                </div>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* Business Creation Modal */}
      {user && (
        <BusinessCreationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleBusinessCreated}
          userId={user.id}
        />
      )}
    </BusinessLayout>
  );
}