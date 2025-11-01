import "@radix-ui/themes/styles.css";
import "./styles/global.css";
import { Noto_Serif_TC } from "next/font/google";
import Script from "next/script";

const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "700", "900"], // Ensure bold fonts are loaded
  display: "swap",
});

export const metadata = {
  title: "Flowersss App",
  description: "A modern flower shop application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className={notoSerifTC.className}>
        {children}
        {/* Load scripts asynchronously using the 'next/script' component */}
        <Script
          strategy="afterInteractive"
          src="https://cdn.jsdelivr.net/npm/p5"
        />
        <Script
          strategy="afterInteractive"
          src="https://cdn.jsdelivr.net/npm/p5.capture@1.6"
        />
      </body>
    </html>
  );
}
