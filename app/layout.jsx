import "./globals.css";

export const metadata = {
  title: "Fresh Paws Grooming Studio",
  description:
    "Gentle dog and cat grooming with full grooms, bath and brush care, spa resets, and appointment requests.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
