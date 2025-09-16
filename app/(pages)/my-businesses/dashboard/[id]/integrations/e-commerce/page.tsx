import { Metadata } from 'next';
import { Suspense } from 'react';
import EcommerceIntegrationsPage from './EcommerceIntegrationsPage';

export const metadata: Metadata = {
  title: 'E-commerce Integrations - AceKya AI',
  description: 'Connect your e-commerce platforms to enable AI-powered customer service',
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EcommerceIntegrationsPage businessId={id} />
    </Suspense>
  );
}
