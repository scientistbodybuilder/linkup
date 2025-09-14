import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
import Header from "../../components/ui/layout/Header";
import Footer from "../../components/ui/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 p-4 flex flex-col items-center justify-center">
        <div className="mt-6 md:mt-8 w-full">{children}</div>
      </main>
      <Footer />
    </div>
  )
}