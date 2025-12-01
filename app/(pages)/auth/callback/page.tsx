"use client";
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import FacebookPageSelector from "@/components/FacebookPageSelector";
import { fetchPages } from "@/app/lib/api";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { ChannelType } from "@/app/lib/types/types";
export type PlatformType = "facebook" | "instagram" | "whatsapp";

function AuthCallbackPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<
    "loading" | "success" | "error" | "selecting"
  >("loading");
  const [message, setMessage] = useState("");
  const [facebookData, setFacebookData] = useState<
    Record<string, any>[] | null
  >(null);
  const [r_key, setRKey] = useState<string>("");
  const { t } = useTranslation();
  const [user_id, setUserId] = useState<string>("");
  const [business_id, setBusinessId] = useState<string>("");
  const [type, setType] = useState<PlatformType>("facebook");
  const [copilot_id, setCopilotId] = useState<string>("");
  useEffect(() => {
    const fetchData = async () => {
      const user = await getCurrentSupabaseUser();
      if (user) {
        setUserId(user.id);
      } else {
        setStatus("error");
        setMessage(t("sessionExpired"));
        setTimeout(() => {
          router.push(`/signup`);
        }, 10000);
        return;
      }

      const key = searchParams?.get("key");
      if (!key) {
        setStatus("error");
        setMessage(t("invalidAuthResponse"));
        setTimeout(() => {
          router.push(`/my-businesses/dashboard/${business_id}/integrations`);
        }, 3000);
        return;
      }

      const businessId = searchParams?.get("business_id");
      if (businessId) {
        setBusinessId(businessId);
      }

      const typeParam = searchParams?.get("type") as PlatformType;
      if (typeParam) {
        setType(typeParam);
      }

      const copilotId = searchParams?.get("copilot_id");
      if (copilotId) {
        setCopilotId(copilotId);
      }

      // Try to detect type from URL or default to facebook
      let detectedType = typeParam || ("facebook" as PlatformType);

      // If no type parameter, try to detect from the referrer or URL pattern
      if (!typeParam) {
        // Check if we can detect from the current URL or referrer
        const referrer = document.referrer;
        if (referrer.includes("/integrations/social")) {
          // This is likely Instagram since it's from social integrations
          detectedType = "instagram" as PlatformType;
          setType("instagram");
        }
      }

      const { pages, retrival_key, error } = await fetchPages(
        key,
        detectedType
      );

      if (pages) {
        setFacebookData(pages);
        setStatus("selecting");
        setRKey(retrival_key || "");
      } else {
        setStatus("error");
        const platformName =
          detectedType === "instagram"
            ? "Instagram"
            : detectedType === "whatsapp"
            ? "WhatsApp"
            : ("Facebook" as ChannelType);
        setMessage(
          `Failed to fetch ${platformName} pages. Error: ${
            error || "Unknown error"
          }`
        );
        setTimeout(() => {
          router.push(`/my-businesses/dashboard/${business_id}/integrations`);
        }, 5000);
      }

      if (pages && pages.length === 0) {
        setStatus("error");
        const platformName =
          detectedType === "instagram"
            ? "Instagram"
            : detectedType === "whatsapp"
            ? "WhatsApp"
            : ("Facebook" as ChannelType);
        setMessage(
          `No ${platformName} accounts found. Please make sure you have ${platformName} Business accounts connected to your Facebook pages.`
        );
        setTimeout(() => {
          router.push(`/my-businesses/dashboard/${business_id}/integrations`);
        }, 5000);
      }
    };
    fetchData();
  }, [searchParams, router]);

  const handlePageSelected = (page: Record<string, any>) => {
    setStatus("success");
    const platformName =
      type === "instagram" 
        ? "Instagram account" 
        : type === "whatsapp"
        ? "WhatsApp account"
        : "Facebook page";
    setMessage(`${platformName} connected successfully!`);
    setTimeout(() => {
      router.push(`/my-businesses/dashboard/${business_id}/integrations`);
    }, 5000);
  };

  const handleCancelSelection = () => {
    router.push(`/my-businesses/dashboard/${business_id}/integrations`);
  };

  if (status === "selecting" && facebookData) {
    return (
      <FacebookPageSelector
        pages={facebookData}
        onPageSelected={handlePageSelected}
        onCancel={handleCancelSelection}
        retrival_key={r_key}
        user_id={user_id}
        copilot_id={copilot_id}
        business_id={business_id}
        type={type as "facebook" | "instagram" | "whatsapp"}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full mx-4">
        <div className="text-center">
          {status === "loading" && (
            <>
              <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Connecting to {type === "instagram" ? "Instagram" : type === "whatsapp" ? "WhatsApp" : "Facebook"}
              </h2>
              <p className="text-gray-600">
                Please wait while we authenticate your account...
              </p>
            </>
          )}

          {status === "success" && (
            <>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {t("success")}
              </h2>
              <p className="text-gray-600">{message}</p>
            </>
          )}

          {status === "error" && (
            <>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {t("error")}
              </h2>
              <p className="text-gray-600">{message}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <AuthCallbackPageContent />
    </Suspense>
  );
}
