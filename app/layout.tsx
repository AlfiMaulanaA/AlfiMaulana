import type React from "react";
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
// @ts-ignore - CSS import side effect
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const poppins = Poppins({ subsets: ["latin"], weight: "400" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  title: "Alfi Maulana Al-Farisi | IoT Engineer, DCIM & Full-Stack Developer",
  description:
    "Portfolio & Freelance Services of Alfi Maulana Al-Farisi — Hardware IoT (ESP32, Modbus, MQTT, UWB), Data Center DCIM, MikroTik Networking, AI Vision, and Full-Stack Web/Mobile.",
  keywords: [
    "Alfi Maulana Al-Farisi",
    "Freelance IoT Engineer Indonesia",
    "Hardware IoT Developer",
    "DCIM Containment Monitoring",
    "UWB Indoor Tracking",
    "Full-Stack Next.js Developer",
    "MikroTik Networking",
    "Industrial Automation PLC SCADA",
  ],
  openGraph: {
    title: "Alfi Maulana Al-Farisi | IoT Engineer & Full-Stack Developer",
    description:
      "Open for Freelance Software Development, Hardware IoT, Data Center DCIM & Networking projects.",
    type: "website",
    images: [{ url: "/hero.jpeg", width: 1200, height: 630, alt: "Alfi Maulana Al-Farisi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alfi Maulana Al-Farisi | IoT Engineer & Full-Stack Developer",
    description:
      "Open for Freelance Software Development, Hardware IoT, Data Center DCIM & Networking projects.",
    images: ["/hero.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Alfi Maulana Al-Farisi",
    jobTitle: "Lead IoT Engineer & Full-Stack Software Developer",
    email: "mailto:alfimaulana2003@gmail.com",
    url: "https://github.com/AlfiMaulanaA",
    knowsAbout: [
      "IoT Hardware & Firmware",
      "Data Center Infrastructure Management (DCIM)",
      "UWB Indoor Tracking",
      "Modbus, BACnet, SNMP, MQTT",
      "MikroTik Networking & VPN",
      "Next.js & Full-Stack Software Development",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
