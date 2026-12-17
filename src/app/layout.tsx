import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/Providers/AuthProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: {"icon":"/mldatasci.ico"},

  title: "mldatasci",
  description: "A platform for competitions, benchmarks, and datasets in Machine Learning and Data Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="mldatasci.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/mldatasci.ico" alt="" width="32" height="32" style={{objectFit:"contain"}} />mldatasci.com</a></div>
        
        <AuthProvider>
          <LanguageProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
              <Toaster position="top-center" />
            </div>
          </LanguageProvider>
        </AuthProvider>
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@mldatasci.com</span>
      </aside>
      </body>
    </html>
  );
}
