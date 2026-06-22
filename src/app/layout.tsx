import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kattamuri Sailesh — Full-Stack & Systems Engineer",
  description:
    "Final-year CS student at VIT with a 9.06 CGPA. Building production-grade full-stack systems with Spring Boot, React, and cloud infrastructure. AWS, Azure & Oracle certified.",
  keywords: [
    "Sailesh Kattamuri",
    "Full Stack Developer",
    "Spring Boot",
    "React",
    "VIT",
    "Software Engineer",
    "Java",
    "Portfolio",
  ],
  authors: [{ name: "Kattamuri Sailesh" }],
  openGraph: {
    title: "Kattamuri Sailesh — Full-Stack & Systems Engineer",
    description:
      "Production-grade full-stack systems. Spring Boot · React · Cloud · AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
