import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "??? ?????? ?? | Simple Tasks App",
  description: "Gujarati todo app built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="gu">
      <body>
        <div id="__app" className="container">
          {children}
        </div>
      </body>
    </html>
  );
}
