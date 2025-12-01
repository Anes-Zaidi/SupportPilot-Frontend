"use client";
import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { FaFacebook, FaInstagram, FaWhatsapp, FaCheck, FaTimes } from "react-icons/fa";
import { FacebookPage } from "@/app/lib/types/types";
import { connectPageToBusiness, connectInstagramAccountToBusiness, connectWhatsAppAccountToBusiness } from "@/app/lib/api";
import { getUserChannels } from "@/app/lib/utils/get_user_channels";
import { useDebounce } from "@/app/lib/hooks/useDebounce";

interface FacebookPageSelectorProps {
  pages: Record<string, any>[];
  onPageSelected: (page: Record<string, any>) => void;
  onCancel: () => void;
  retrival_key: string;
  user_id: string;
  business_id: string;
  copilot_id: string;
  type?: "facebook" | "instagram" | "whatsapp";
}

export default function FacebookPageSelector({
  pages,
  onPageSelected,
  onCancel,
  retrival_key,
  user_id,
  business_id,
  copilot_id,
  type = "facebook"
}: FacebookPageSelectorProps) {
  const { t } = useTranslation();
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [existingChannels, setExistingChannels] = useState<any[]>([]);
  const [loadingChannels, setLoadingChannels] = useState(true);

  // Fetch existing channels on component mount
  useEffect(() => {
    const fetchExistingChannels = async () => {
      try {
        const channelType = type === "instagram" ? "Instagram" : type === "whatsapp" ? "WhatsApp" : "Facebook";
        const { data, error } = await getUserChannels(Number(business_id), channelType);
        if (error) {
          console.error("Error fetching existing channels:", error);
        } else {
          setExistingChannels(data || []);
        }
      } catch (err) {
        console.error("Error fetching existing channels:", err);
      } finally {
        setLoadingChannels(false);
      }
    };

    fetchExistingChannels();
  }, [business_id, type]);

  const handlePageSelect = (pageId: string) => {
    // Check if page is already connected
    const page = pages.find(p => p.id === pageId);
    if (page && isPageAlreadyConnected(page.name)) {
      return; // Don't allow selection of already connected pages
    }
    setSelectedPage(selectedPage === pageId ? null : pageId);
  };

  const isPageAlreadyConnected = (pageName: string) => {
    return existingChannels.some(channel => channel.name === pageName);
  };

  const handleConnectPage = useCallback(async () => {
    if (!selectedPage) {
      setError(t("pleaseSelectPage"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const selectedPageObject = pages.find((page: Record<string, any>) => page.id === selectedPage);
      if (selectedPageObject) {
        let success;
        if (type === "instagram") {
          success = await connectInstagramAccountToBusiness(selectedPageObject, business_id, copilot_id, retrival_key, user_id, setError);
        } else if (type === "whatsapp") {
          success = await connectWhatsAppAccountToBusiness(selectedPageObject, business_id, copilot_id, retrival_key, user_id, setError);
        } else {
          success = await connectPageToBusiness(selectedPageObject as FacebookPage, business_id, copilot_id, retrival_key, user_id, setError);
        }
        if (success) {
          onPageSelected(selectedPageObject);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect page");
    } finally {
      setLoading(false);
    }
  }, [selectedPage, pages, business_id, copilot_id, retrival_key, user_id, onPageSelected, t, type]);

  const debouncedHandleConnectPage = useDebounce(handleConnectPage, 1000);


  return (
    <div className="fixed inset-0 bg-transparent flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {type === "instagram" ? (
              <FaInstagram className="w-6 h-6 text-[#E4405F]" />
            ) : type === "whatsapp" ? (
              <FaWhatsapp className="w-6 h-6 text-[#25D366]" />
            ) : (
              <FaFacebook className="w-6 h-6 text-[#1877F3]" />
            )}
            <h2 className="text-xl font-semibold text-gray-900">
              {type === "instagram" 
                ? t("selectInstagramAccounts") 
                : type === "whatsapp"
                ? "Select WhatsApp Accounts"
                : t("selectFacebookPages")}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes className="w-5 h-5" />
          </button>
        </div>

        <p className="text-gray-600 mb-6">
          {type === "instagram" 
            ? t("selectInstagramAccountsDescription") 
            : type === "whatsapp"
            ? "Choose which WhatsApp Business accounts you want to connect to your business. You can select multiple accounts."
            : t("selectFacebookPagesDescription")}
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {loadingChannels ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-[#1877F3] border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-2 text-gray-600">{t("loading")}</span>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            {pages.map((page: Record<string, any>) => {
              const isConnected = isPageAlreadyConnected(page.name);
              return (
                <div
                  key={page.id}
                  className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
                    isConnected
                      ? "border-gray-300 bg-gray-50 cursor-not-allowed opacity-60"
                      : selectedPage === page.id
                      ? "border-[#1877F3] bg-blue-50 cursor-pointer"
                      : "border-gray-200 hover:border-gray-300 cursor-pointer"
                  }`}
                  onClick={() => !isConnected && handlePageSelect(page.id)}
                >
                  <div className="flex items-center gap-3">
                    {/* Facebook Page Picture */}
                    {page.picture && (
                      <img
                        src={page.picture}
                        alt={page.name}
                        className="w-10 h-10 object-cover rounded-lg shadow-sm border border-gray-200"
                        style={{ transition: "box-shadow 0.2s, border-color 0.2s" }}
                      />
                    )}
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isConnected
                        ? "border-green-500 bg-green-500"
                        : selectedPage === page.id
                        ? "border-[#1877F3] bg-[#1877F3]"
                        : "border-gray-300"
                    }`}>
                      {isConnected ? (
                        <FaCheck className="w-3 h-3 text-white" />
                      ) : selectedPage === page.id && (
                        <FaCheck className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <div>
                      <h3 className={`font-medium ${isConnected ? "text-gray-500" : "text-gray-900"}`}>
                        {page.name}
                      </h3>
                      {isConnected && (
                        <p className="text-xs text-green-600 font-medium">{t("alreadyConnected")}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    ID: {page.id}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            disabled={loading}
          >
            {t("cancel")}
          </button>
          <button
            onClick={debouncedHandleConnectPage}
            disabled={loading || !selectedPage}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              loading || !selectedPage
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#1877F3] text-white hover:bg-[#1877F3]/90"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {t("connecting")}
              </span>
            ) : (
              t("connect")
            )}
          </button>
        </div>
      </div>
    </div>
  );
} 