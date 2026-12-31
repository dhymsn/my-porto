import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import AiAssistant from "@/components/AiAssistant";
import { BackToTopButton } from "@/components/BackToTopButton";

export const metadata: Metadata = {
  title: "Dhymas Nanda - Software Engineer",
  description: "Dhymas Nanda - Software Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-black" suppressHydrationWarning>
      <body className="antialiased font-sans overflow-x-hidden min-h-screen flex flex-col">
        <CustomCursor />
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          <AiAssistant />
          <BackToTopButton />
        </div>
        {children}
      </body>
    </html>
  );
}