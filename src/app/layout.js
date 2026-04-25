import "./globals.css";

export const metadata = {
  title: "Manila Classico Reservation System",
  description: "Manila Classico Reservation System Landing Page",
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
