import { inter } from "./fonts";
import { Providers } from "./providers";
import { BottomNav } from "@/widgets/bottom-nav";
import { Toaster } from "sonner";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body>
        <Providers>
          {children}
          <BottomNav />
        </Providers>
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
