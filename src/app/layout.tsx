import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "学习复习助手 - 广州中小学教材",
  description: "广州中小学全科复习平台，含视频学习、课后作业、AI批改",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50">
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  );
}
