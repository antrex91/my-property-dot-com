import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "./components/BottomNav";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f3e8ff] antialiased overflow-x-hidden">
        <BottomNav />
        <div className="pb-[76px] md:pb-0 min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}