import * as React from 'react';
import { Toaster } from 'sonner';
import DashboardPage from './components/Dashboard';

// This component acts like a Next.js `layout.tsx` + `page.tsx` combined
// In a real Next.js app, the <Toaster> would be in app/layout.tsx
// and <DashboardPage> would be the content of app/page.tsx

export default function App() {
  return (
    <div className="antialiased min-h-screen font-sans">
      <DashboardPage />
      <Toaster position="top-center" richColors />
    </div>
  );
}