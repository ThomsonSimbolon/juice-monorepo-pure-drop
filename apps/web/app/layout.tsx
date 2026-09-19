import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PureDrop • Cold-Pressed Juices & Organic Smoothies',
  description: 'Pure, raw cold-pressed juices, superfood smoothies, and restorative cleanse programs delivered directly to your doorstep.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-[#FAF8FF] text-[#131B2E]">
        {children}
      </body>
    </html>
  );
}
