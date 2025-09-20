import "./globals.css";
import { ReactNode } from "react";
export const metadata = {
  title: "Amazing Next.js App",
  description: "Home, About, Contact with hero image",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
      
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
