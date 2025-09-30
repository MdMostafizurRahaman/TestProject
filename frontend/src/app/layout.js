import "./globals.css";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: "CPS Academy - Course Management Platform",
  description: "Professional course management platform with role-based access control. Learn, grow, and excel with CPS Academy.",
  keywords: "education, courses, learning, academy, management, online learning",
  authors: [{ name: "CPS Academy" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
