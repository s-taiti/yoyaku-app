import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "カヌー・SUP受付 | しろしたテラス",
  description: "しろしたテラスのカヌー・SUP受付フォーム",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
