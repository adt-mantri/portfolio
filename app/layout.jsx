import "./globals.css";

export const metadata = {
  title: "Aditi Mantri — Software Engineer · art meets engineer",
  description:
    "Aditi Mantri — software engineer building at the seam of art and engineering. Full-stack systems, secure by design, interfaces drawn with code.",
  openGraph: {
    title: "Aditi Mantri — art meets engineer",
    description:
      "Full-stack systems, secure by design, and interfaces drawn by algorithm.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#E7E2D6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
