import type { Metadata } from "next";
import MainNavigation from "@/components/MainNavigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cities App",
  description: "Przeglądaj i wyszukuj miasta warte odwiedzenia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl">
      <body>
        <header className="site-header">
          <p className="site-name">Cities App</p>
          <MainNavigation />
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <p>Cities App – miasta warte odwiedzenia</p>
        </footer>
      </body>
    </html>
  );
}
