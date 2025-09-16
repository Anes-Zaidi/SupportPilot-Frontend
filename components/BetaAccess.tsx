import { useTranslation } from "react-i18next";
import Link from "next/link";
import { FaRocket } from "react-icons/fa";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { User } from "@/app/lib/types/types";
import routes from "@/app/lib/routes";
import { LoadingSpinner } from "./business/shared";
import { logger } from "@/app/core";
import { requestBetaAccess, getBetaAccessStatus } from "@/app/lib/api";
import SuccessModal from "./SuccessModal";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function BetaAccess() {
  const { t } = useTranslation("landing");
  const { registerElement, getAnimationClasses } = useScrollAnimation();
  const [requestedBetaAccess, setRequestedBetaAccess] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const fetchRequestedBetaAccess = async () => {
      const user = await getCurrentSupabaseUser();
      setUser(user);
      
      if (user) {
        try {
          const result = await getBetaAccessStatus(user.id);
          if (result.success && result.data) {
            setRequestedBetaAccess(result.data.requestedBetaAccess);
          }
        } catch (error) {
          logger.error('Error fetching beta access status:', error);
        }
      }
    };
    fetchRequestedBetaAccess();
  }, []);

  return (
    <div className={getAnimationClasses('beta-access', 'text-center mt-16')} id="beta-access" {...registerElement('beta-access')}>
      <div className={getAnimationClasses('beta-access-card', 'bg-white rounded-2xl shadow-lg p-8 border border-gray-100 max-w-4xl mx-auto', { delay: 200 })} {...registerElement('beta-access-card')}>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          {t("waitlist.bottomCta.title")}
        </h3>
        <p className="text-gray-600 mb-6">{t("betaAccess.subtitle")}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* If the user is not signed in and has not requested beta access */}
          {!user ? (
            <Link
              href={routes.signup}
              className="inline-flex items-center bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg"
            >
              <FaRocket className="w-5 h-5 mr-2" />
              {t("betaAccess.signUpButton")}
            </Link>
          ) : !requestedBetaAccess ? (
            <div>
              <Button
                onClick={async () => {
                  setIsLoading(true);
                  try {
                    const result = await requestBetaAccess(user.id);
                    if (result.success) {
                      setRequestedBetaAccess(true);
                      setShowSuccessModal(true);
                    } else {
                      throw new Error(result.error || 'Failed to request beta access');
                    }
                  } catch (error: any) {
                    logger.error('Error requesting beta access:', error);
                    // You can add error handling here if needed
                  } finally {
                    setIsLoading(false);
                  }
                }}
              >
                {t("betaAccess.requestBeta")}
              </Button>
            </div>
          ) : (
            <Button className="inline-flex items-center bg-gradient-to-r 
            from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-lg hover:from-cyan-700 
            hover:to-blue-700 transition-all duration-200 font-semibold text-md md:text-lg shadow-lg">
              <FaRocket size={30} className="mr-2" />
              {t("betaAccess.requestBetaSuccess")}
            </Button>
          )}
        </div>
      </div>
      
      {/* Success Modal */}
      <SuccessModal 
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        type="beta-access"
      />
    </div>
  );
}