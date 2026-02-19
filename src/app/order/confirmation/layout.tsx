import { Suspense } from 'react';

export default function OrderConfirmationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<Loading />}>{children}</Suspense>;
}

function Loading() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <div className="text-gray-500 text-6xl mb-4">⏳</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Loading Order Details...
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Please wait while we retrieve your order information.
        </p>
      </div>
    </main>
  );
}
