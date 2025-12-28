import { Suspense } from 'react';
import { PulseHeader } from '@/components/organisms/PulseHeader';
import { PulseLoading } from './loading';

export default function PulseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <PulseHeader />
      <Suspense fallback={<PulseLoading />}>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </Suspense>
    </div>
  );
}