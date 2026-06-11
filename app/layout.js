import "./globals.css";

export const metadata = {
  title: "Saba | Social Media Manager",
  description:
    "Social media strategy, content planning, community management, and campaign support for brands worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
