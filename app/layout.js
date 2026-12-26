import "./globals.css";
import { SITE } from "@/content/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s, ${SITE.name}` },
  description: SITE.description,
  openGraph: { title: SITE.name, description: SITE.description, images: ["/cards/silent-vigil.webp"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
