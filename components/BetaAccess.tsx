import { useTranslation } from "react-i18next";
import Link from "next/link";
import { FaRocket } from "react-icons/fa";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { useEffect, useState } from "react";
import {PublicSupabaseClient} from "@/app/lib/supabase";
import { Button } from "./ui/button";
import { User } from "@/app/lib/types/types";
import  routes  from "@/app/lib/routes";
import { handleBetaAccessRequest } from "@/app/lib/util";
import { LoadingSpinner } from "./business/shared";
import { logger } from "@/app/core";
import { toast } from "react-toastify";


export default function BetaAccess() {
    const { t } = useTranslation('landing');
    const [requestedBetaAccess, setRequestedBetaAccess] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchRequestedBetaAccess = async () => {
            const user = await getCurrentSupabaseUser();
            setUser(user);
            const requestedBetaAccess = await PublicSupabaseClient.from('profile').select('requested_beta_access').eq('id', user?.id);
            setRequestedBetaAccess(requestedBetaAccess.data?.[0].requested_beta_access);
        };
        fetchRequestedBetaAccess();
    }, []); 


    return (
    <div className="text-center mt-16" id="beta-access">
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold text-gray-900 mb-4">
        {t('waitlist.bottomCta.title')}
      </h3>
      <p className="text-gray-600 mb-6">
        {t('waitlist.bottomCta.description')}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {/* If the user is signed in and has not requested beta access */}
      {!requestedBetaAccess && user ? 
      <div>
        <Button
          onClick={async () => {
            setIsLoading(true); 
            try{
              const result = await handleBetaAccessRequest();
              if (result) {
                setRequestedBetaAccess(result);
              }
            } catch (error : any ) {
              logger.error(error);
              toast.error(t('betaAccess.requestBetaError'));
              setRequestedBetaAccess(false);
            } finally {
              setIsLoading(false);
            }
          }}
        >
          {t('betaAccess.requestBeta')}
        </Button>
        {
        isLoading ? <LoadingSpinner /> :
        <p className="text-gray-600 text-sm">
          {t('betaAccess.requestBetaDescription')}
        </p>
        }
      </div>
      :
      <Button 
        className="inline-flex items-center bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg"
      >
        <FaRocket className="w-5 h-5 mr-2" />
        {t('betaAccess.requestBetaSuccess')}
      </Button>}

      {/* If the user is not signed in and has not requested beta access */}
      { (!requestedBetaAccess && !user ) &&
      <Link
        href={routes.signup}
        className="inline-flex items-center bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-4 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg"
      >
        <FaRocket className="w-5 h-5 mr-2" />
        {t('betaAccess.signUpButton')}
      </Link>
      }
      </div>
    </div>
  </div>
  );
}