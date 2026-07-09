import './globals.css';

export const metadata = {
  title: 'FREE WIFI Portal',
  description: 'Free WiFi hotspot portal — watch ads or subscribe for internet access.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
