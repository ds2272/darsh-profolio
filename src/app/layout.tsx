import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Darsh Srivastava | Computer Engineering",
  description: "Personal portfolio of Darsh Srivastava — hardware, chip design, embedded systems, and software.",
  openGraph: { title: "Darsh Srivastava | Computer Engineering", description: "Computer Engineering portfolio focused on hardware, chip design, embedded systems, and software.", type: "website" },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={cn("font-sans", geist.variable)}><body>{children}</body></html>}
