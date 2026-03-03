import React from "react";
import "./globals.css";

export const metadata = {
  title: "베이비 세이프 - 육아용품 안전 정보",
  description: "육아용품 유해 성분 및 리콜 정보 플랫폼",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
