import type { Metadata } from "next";
import "./globals.css";
import { Outfit } from 'next/font/google'
import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

// Authentication disabled for local testing
// Original: import { ClerkProvider } from '@clerk/nextjs'
// Original: import { ConvexClientProvider } from "./ConvexClientProvider";

export const metadata: Metadata = {
  title: "AI Agent Builder Platform",
  description: "The app where you can build AI Agent by simply drag and drop",
};

const outfit = Outfit({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={outfit.className}
      >
        <Provider>
          {children}
          <Toaster />
        </Provider>
      </body>
    </html>
  );
}
