import "./globals.css";

export const metadata = {
  title: "泡泡爪 Paw Spa | 宠物洗护店",
  description:
    "泡泡爪 Paw Spa 宠物洗护店，提供犬猫精洗、造型修剪、皮毛护理、幼宠适应洗与上门接送预约。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
