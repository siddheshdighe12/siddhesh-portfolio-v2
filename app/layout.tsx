import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siddhesh Dighe | Full Stack Web Developer",
  description:
    "Portfolio of Siddhesh Dighe, a Full Stack Web Developer and Computer Science Engineering student passionate about building modern web applications.",
  keywords: [
    "Siddhesh Dighe",
    "Full Stack Web Developer",
    "Portfolio",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Nashik",
  ],
  authors: [{ name: "Siddhesh Dighe" }],
  openGraph: {
    title: "Siddhesh Dighe | Full Stack Web Developer",
    description:
      "Portfolio of Siddhesh Dighe, a Full Stack Web Developer and Computer Science Engineering student passionate about building modern web applications.",
    type: "website",
    locale: "en_IN",
  },
  // Google Search Console verification — preserve in future updates
  verification: {
    google: "wglv9l5OQthChd2XJnDeqyKO-NnD9DhFzrm8xg9zrUg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.className} h-full antialiased`}>
      <body className="min-h-full bg-[#fbf8cc] text-[#03045e] selection:bg-[#f5ee84] selection:text-[#03045e]">
        {children}
      </body>
    </html>
  );
}
