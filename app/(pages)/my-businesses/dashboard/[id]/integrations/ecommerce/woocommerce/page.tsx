"use client";

import { useParams } from "next/navigation";
import { BusinessLayout } from "@/components/business";
import WooCommerceIntegration from "../../e-commerce/components/WooCommerceIntegration";

export default function WooCommerceIntegrationPage() {
  const { id } = useParams() as { id: string };

  return (
    <BusinessLayout
      title="WooCommerce Integration"
      subtitle="Connect your WordPress WooCommerce store"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "E-commerce", href: `/my-businesses/dashboard/${id}/integrations/ecommerce` },
        { label: "WooCommerce" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <WooCommerceIntegration businessId={id} />
      </div>
    </BusinessLayout>
  );
}
