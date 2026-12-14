import type { Metadata } from "next";
import MobileJoinBar from "@/components/chrome/MobileJoinBar";
import ScrollTopButton from "@/components/chrome/ScrollTopButton";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default: "SALESFORCE CAMPUS CLUB",
    template: "%s | Salesforce Campus Club",
  },
  description:
    "Salesforce Campus Club is a student community exploring Salesforce, Agentforce, AI and technology — where ideas become experiences.",
  keywords: ["Salesforce Campus Club", "Salesforce", "Agentforce", "AI", "student community", "tech club"],
  icons: {
    icon: "/images/club logo.jpg",
    shortcut: "/images/club logo.jpg",
    apple: "/images/club logo.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="absolute top-4 left-4 z-[100] inline-flex min-h-11 -translate-y-[200%] items-center rounded-full bg-[#1E4E9C] px-5 text-sm font-semibold text-[#F7F4EE] opacity-0 transition-all focus:translate-y-0 focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1D]"
        >
          Skip to main content
        </a>
        <div id="main-content">{children}</div>
        <MobileJoinBar />
        <ScrollTopButton />
      </body>
    </html>
  );
}
