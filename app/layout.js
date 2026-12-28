import { Gloock, Figtree } from "next/font/google";
import { ThemeProvider } from "next-themes";

import "aos/dist/aos.css";
import "./globals.css";
import Footer from "./component/Footer";
import Header from "./component/Header";

const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata = {
  title: "PrettyBykikky",
  description: "Book nail and hair appointments",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${gloock.variable} ${figtree.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-bg font-body text-text">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
         <Header/>
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}