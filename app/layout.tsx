import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ARO Technologies Inc. | Industrial Automation Excellence Since 1990",
  description: "ARO Technologies Inc. delivers high-quality industrial automation, controls, electrical, and mechanical solutions with over 30 years of experience in Collingwood, Ontario.",
  keywords: "industrial automation, PLC programming, SCADA, electrical design, mechanical design, robot programming, process control, Collingwood, Ontario",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} antialiased bg-white text-industrial-dark`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
