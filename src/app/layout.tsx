import type { Metadata } from "next";
import { Lora, Poppins } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sage Education Consultancy | Your next step starts here",
  description:
    "Free, friendly guidance for college leavers across the UK. Figure out what's next — whether that's uni, an apprenticeship, or something else entirely.",
  keywords: [
    "college leavers",
    "further education",
    "career guidance",
    "university advice",
    "UK students",
    "apprenticeships",
  ],
  openGraph: {
    title: "Sage Education Consultancy",
    description: "Your next step after college starts here. Free guidance for UK college leavers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${lora.variable} ${poppins.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
