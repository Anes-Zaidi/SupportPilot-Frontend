import { Metadata } from 'next';
import { Suspense } from 'react';
import EcommerceIntegrationsPage from './EcommerceIntegrationsPage';

export const metadata: Metadata = {
  title: 'E-commerce Integrations - AceKya AI',
  description: 'Connect your e-commerce platforms to enable AI-powered customer service',
};

export default function Page({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EcommerceIntegrationsPage businessId={params.id} />
    </Suspense>
  );
}
