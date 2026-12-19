import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";

export const metadata: Metadata = {
  title: "AirSend — Business Email for Your Team | Hosted Custom Domain Email",
  description:
    "Use your domain for customer conversations. Mix $2, $5, and $15 mailbox plans per employee in one workspace, share orders@ and sales@ without shared passwords, and keep full data control.",
  icons: {
    icon: "/brand/Fav.png",
    apple: "/brand/app-icon-light.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          src="https://mcp.figma.com/mcp/html-to-design/capture.js"
          async
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-carbon-1000 antialiased">
        <MotionProvider />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
