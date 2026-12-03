import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Green Pepper — A little spice. A lot of impact.",
  description: "Green Pepper is an independent creative agency for bold brands, thoughtful digital experiences, and ideas with a little more flavour.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
