import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Productivity Dashboard — Time Tracking for Teams",
  description: "Transform Discord into a productivity workspace. Track time, generate reports, and manage tasks across your Discord channels."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="069c5fc7-bd03-4d0d-808f-615803ef47ff"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
