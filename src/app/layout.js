import Header from "@/components/module/header/Header";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="px-10">
        <Header/>
        {children}
      </body>
    </html>
  );
}
