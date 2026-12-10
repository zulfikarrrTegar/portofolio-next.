
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Portofolio | Zulfikar Tegar Firmansyah",
  description: "Portofolio pribadi dan perjalanan belajar pengembangan web.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-latar dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
