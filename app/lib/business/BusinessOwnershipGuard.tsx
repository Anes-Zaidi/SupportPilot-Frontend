"use client";
import { useEffect, useState, ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBusinessById } from "@/app/lib/api";
import { getSession } from "@/app/lib/session";

interface BusinessOwnershipGuardProps {
  children: ReactNode;
  businessIdParamKey?: string; // defaults to "id"
}

export default function BusinessOwnershipGuard({
  children,
  businessIdParamKey = "id",
}: BusinessOwnershipGuardProps) {
  const params = useParams();
  const router = useRouter();
  const businessId = params?.[businessIdParamKey] as string | undefined;
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;
    if (!businessId) {
      router.replace("/404");
      return;
    }

    (async () => {
      // Get the cached session (fast, no network) first
      const session = await getSession();

      if (!isMounted) return;

      const currentUserId = session?.user?.id;
      if (!currentUserId) {
        router.replace("/404");
        return;
      }

      // Then fetch the business details
      const businessResponse = await getBusinessById(businessId);

      if (!isMounted) return;

      if (!businessResponse.success || !businessResponse.data) {
        router.replace("/404");
        return;
      }

      const business = businessResponse.data;
      if (currentUserId !== (business as any).author_id) {
        router.replace("/404");
        return;
      }

      setIsAllowed(true);
    })();

    return () => {
      isMounted = false;
    };
  }, [businessId, router]);

  if (isAllowed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600">
        Loading...
      </div>
    );
  }

  if (!isAllowed) return null;
  return <>{children}</>;
}


