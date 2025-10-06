"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { BusinessLayout } from "@/components/business";
import routes from "@/app/lib/routes";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { User } from "@/app/lib/types/types";
import { useApiKeys, useKeyVisibility } from "./hooks";
import {
  AuthRequired,
  HeaderCard,
  KeyTypeSection,
  LoadingState,
  SecurityNotice,
} from "./components";

export default function ApiKeysPage() {
  const { b_id } = useParams() as { b_id: string };
  const [user, setUser] = useState<User | null>(null);

  // Custom hooks
  const { apiKeys, isLoading, isCreating, createKey, deleteKey, getKeyByType } = useApiKeys(b_id, user);
  const { toggleVisibility, copyKey, isVisible, isCopied } = useKeyVisibility();

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentSupabaseUser();
      setUser(user);
    };
    fetchUser();
  }, []);

  // Show login prompt if no user
  if (user === null) {
    return <AuthRequired />;
  }

  return (
    <BusinessLayout
      title="API Keys"
      subtitle="Manage your API keys and access tokens"
      breadcrumbs={[
        { label: "My Business", href: routes.myBusinesses },
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "API Keys" }
      ]}
      className="p-3 sm:p-4 lg:p-6 bg-slate-950 min-h-screen"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <HeaderCard />

        {isLoading ? (
          <LoadingState />
        ) : (
          <div className="space-y-6">
            <KeyTypeSection
              type="anon"
              apiKey={getKeyByType('anon')}
              isVisible={isVisible}
              isCopied={isCopied}
              onToggleVisibility={toggleVisibility}
              onCopyKey={copyKey}
              onDeleteKey={deleteKey}
              onCreateKey={() => createKey('anon')}
              isCreating={isCreating}
              disabled={!user}
            />
            
            <KeyTypeSection
              type="private"
              apiKey={getKeyByType('private')}
              isVisible={isVisible}
              isCopied={isCopied}
              onToggleVisibility={toggleVisibility}
              onCopyKey={copyKey}
              onDeleteKey={deleteKey}
              onCreateKey={() => createKey('private')}
              isCreating={isCreating}
              disabled={!user}
            />
            
          </div>
        )}
        
        <SecurityNotice />
      </div>

    </BusinessLayout>
  );
}
