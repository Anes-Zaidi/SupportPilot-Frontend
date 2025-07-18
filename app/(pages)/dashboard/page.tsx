"use client";
import { useEffect, useState } from "react";
import Sidebar from "../../../components/SideBar";
import TopNav from "../../../components/TopNav";
import BusinessCreationModal from "../../../components/BusinessCreationModal";
import BusinessCard from "../../../components/BusinessCard";
import { getUserBusinesses } from "../../lib/api";
import type { Tables } from "../../lib/database.types";
import type { User } from "@supabase/supabase-js";
import { FaPlus, FaBuilding, FaSpinner } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { getCurrentSupabaseUser } from "../../lib/session";

// Use the generated type for a business row
export type Business = Tables<"Business">;

export default function DashboardPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    loadUserAndBusinesses();
  }, []);


  const loadUserAndBusinesses = async () => {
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
          setBusinesses(businessesResponse.data as Business[]);
        } else {
          setError(businessesResponse.error || "Failed to load businesses");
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
    loadUserAndBusinesses(); // Refresh the list
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <TopNav />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FaSpinner className="animate-spin w-8 h-8 text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">{t("loading")}</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen bg-gray-50`}>
      <Sidebar />
      <div className={`flex-1 flex flex-col`}>
        <TopNav />
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t("myBusinesses")}</h1>
              <p className="text-gray-600 mt-1">{t("manageYourBusinesses")}</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <FaPlus className="w-4 h-4" />
              {t("createBusiness")}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-600">{error}</p>
              <button
                onClick={loadUserAndBusinesses}
                className="text-red-600 underline mt-2"
              >
                {t("tryAgain")}
              </button>
            </div>
          )}

          {/* Businesses Grid */}
          {businesses.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBuilding className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">{t("noBusinesses")}</h3>
              <p className="text-gray-600 mb-6">{t("createYourFirstBusiness")}</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {t("createBusiness")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businesses.map((business) => (
                <BusinessCard
                  key={business.id}
                  business={business}
                  onRefresh={loadUserAndBusinesses}
                />
              ))}
            </div>
          )}
        </main>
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
    </div>
  );
}
