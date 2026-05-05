import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VoteGuard – Detect Suspicious Voting Patterns",
  description: "AI-powered tool that analyzes voting patterns to detect self-promotion and manipulation on social platforms."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="050fcce7-a74a-4ee2-907a-d00ed32006da"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
