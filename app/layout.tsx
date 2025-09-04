import type { Metadata } from "next";
import "@app/globals.css";
import I18nProvider from "@/components/I18nProvider";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "EcomCopilot",
  description: "EcomCopilot helps run your e-commerce business on autopilot",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body
        className="font-sans text-black"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
