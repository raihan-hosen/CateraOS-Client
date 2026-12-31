import { Inter, Playfair_Display } from "next/font/google";

const inter = {
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
};

const playfairDisplay = {
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
};

export const metadata = {
  title: {
    default: "CateraOS — Great food for every occasion",
    template: "%s | CateraOS",
  },
  description:
    "Compare verified catering packages across Bangladesh and book the right kitchen for your event in minutes.",
  openGraph: {
    title: "CateraOS — Great food for every occasion",
    description:
      "Compare verified catering packages across Bangladesh and book the right kitchen for your event in minutes.",
    images: ["https://cateraos.com/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};