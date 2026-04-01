import "./globals.css";

export const metadata = {
  title: "Your Portfolio",
  description: "Websites that turn views into customers",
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
