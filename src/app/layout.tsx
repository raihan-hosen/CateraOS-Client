import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ToastProvider } from "@/components/providers/toast-provider";
import { AiChat } from "@/components/ai-chat";
import "./globals.css";

const inter = Inter({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CateraOS — Great food for every occasion",
    template: "%s | CateraOS",
  },
  description:
    "Compare verified catering packages across Bangladesh and book the right kitchen for your event in minutes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <AiChat />
        <ToastProvider />
      </body>
    </html>
  );
}