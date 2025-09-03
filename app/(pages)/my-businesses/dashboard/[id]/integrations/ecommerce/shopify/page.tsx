"use client";

import { useParams } from "next/navigation";
import { BusinessLayout } from "@/components/business";
import ShopifyIntegration from "../../components/ShopifyIntegration";

export default function ShopifyIntegrationPage() {
  const { id } = useParams() as { id: string };

  return (
    <BusinessLayout
      title="Shopify Integration"
      subtitle="Connect your Shopify store for AI-powered customer service"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "E-commerce", href: `/my-businesses/dashboard/${id}/integrations/ecommerce` },
        { label: "Shopify" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <ShopifyIntegration businessId={id} />
      </div>
    </BusinessLayout>
  );
}
