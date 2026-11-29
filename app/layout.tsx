"use client";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";

export const metadata: Metadata = {
  title: "MyPropertyDotCom - Buy, Sell & Rent Properties in Nigeria",
  description: "Find houses, lands, shops and properties for sale and rent in Nigeria. Upload your property, become an agent and earn.",
  manifest: "/manifest.json",
  themeColor: "#7C3AED",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MyPropertyDotCom",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#7C3AED",
};

function BottomNav() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setCurrentUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => setCurrentUser(session?.user || null));
    return () => listener.subscription.unsubscribe();
  }, []);

  const goProtected = (path: string) => {
    if (!currentUser) {
      alert('Signup Now to continue 💜 Create your free office first.');
      router.push(`/signup?next=${encodeURIComponent(path)}`);
      return;
    }
    router.push(path);
  };

  return (
    <>
      {/* ============ MOBILE TOP BAR - WITH SIGNUP + LOGIN - MOBILE ONLY ============ */}
      <div className="md:hidden sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200 px-3 py-2.5 flex items-center justify-between gap-2">
        <Link href="/" className="font-black text-[15px] text-[#7C3AED] leading-none">
          MyProperty<span className="text-black">DotCom</span>
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/login"
            className="text-[12px] font-bold px-3 py-2 rounded-full border border-[#7C3AED] text-[#7C3AED] bg-white"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="text-[12px] font-bold px-3.5 py-2 rounded-full bg-[#7C3AED] text-white shadow"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* ============ YOUTUBE-STYLE BOTTOM NAV - MOBILE ONLY ============ */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-2xl border-t border-gray-200 shadow-[0_-8px_30px_rgba(0,0,0,0.10)] pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5 max-w-[520px] mx-auto">
          <Link href="/" className="flex flex-col items-center py-2 active:bg-purple-50">
            <span className="text-[22px] leading-none">🏠</span>
            <span className="text-[10px] font-bold mt-1">Home</span>
          </Link>
          <button onClick={() => goProtected('/upload')} className="flex flex-col items-center py-2 active:bg-purple-50">
            <span className="text-[22px] leading-none">➕</span>
            <span className="text-[10px] font-bold mt-1">Upload</span>
          </button>
          <Link href="/signup" className="flex flex-col items-center py-1 active:bg-purple-50">
            <span className="w-[42px] h-[42px] bg-[#7C3AED] text-white rounded-full flex items-center justify-center text-[22px] shadow-lg -mt-5 border-4 border-white">🧑‍💼</span>
            <span className="text-[10px] font-bold mt-0.5">Sign Up</span>
          </Link>
          <button onClick={() => goProtected('/agent-dashboard')} className="flex flex-col items-center py-2 active:bg-purple-50">
            <span className="text-[22px] leading-none">📊</span>
            <span className="text-[10px] font-bold mt-1">Dashboard</span>
          </button>
          <Link href="/login" className="flex flex-col items-center py-2 active:bg-purple-50">
            <span className="text-[22px] leading-none">👤</span>
            <span className="text-[10px] font-bold mt-1">Log In</span>
          </Link>
        </div>
      </nav>
    </>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f3e8ff] antialiased overflow-x-hidden">
        <BottomNav />

        {/* PAGE CONTENT - Bottom padding on mobile only so Bottom Nav doesn't cover content */}
        <div className="pb-[76px] md:pb-0 min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}