import "./globals.css";
import { SessionProvider } from "@/context/SessionContext";
import { UserProvider } from "@/context/UserContext";

export const metadata = {
  title: "Zuree Fibre | Wi-Fi Captive Portal",
  description:
    "Free daily internet access for inactive fibre customers, powered by sponsored brand experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <UserProvider>
          <SessionProvider>
            <main className="flex min-h-screen items-center justify-center bg-navy/40 px-4 py-10">
              <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-azure shadow-card">
                {children}
              </div>
            </main>
          </SessionProvider>
        </UserProvider>
      </body>
    </html>
  );
}
