import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IRCTC PNR Status",
  description: "Check your IRCTC PNR status with live updates and confirmation chances.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.className} antialiased min-h-screen relative font-sans`}
      >
        <div className="fixed inset-0 z-[-1] bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="absolute top-0 -translate-y-12 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px]"></div>
          <div className="absolute bottom-0 translate-y-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[128px]"></div>
        </div>
        {children}
      </body>
    </html>
  );
}
