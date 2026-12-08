
import "./globals.css";
import Footer from "../components/Footer";

export const metadata = {
  title: "Portofolio | Zulfikar Tegar Firmansyah",
  description: "Portofolio pribadi dan perjalanan belajar pengembangan web.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-full flex flex-col bg-latar text-gray-800">
        {children}
        <Footer />
      </body>
    </html>
  );
}
