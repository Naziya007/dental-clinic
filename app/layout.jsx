import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-700.css";
import "./landing.css";
export const metadata = {
  title: "Halo Dental | Family & Cosmetic Dentist in Delhi NCR",
  description:
    "Gentle family and cosmetic dentistry in Delhi NCR: check-ups, implants, aligners, whitening and smile makeovers. Book a free consultation with Halo Dental.",
};
export const viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
