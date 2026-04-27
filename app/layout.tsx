import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Providers from "@/components/Providers";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Providers>
          <div className="flex">
            <Sidebar />
            <main className="ml-64 w-full p-6">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}