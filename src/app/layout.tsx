import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: process.env.APP_NAME ?? "운명을보는회사원 | Saju + Face Reading",
  description: "사주와 관상을 결합해 맞춤 운세를 제공합니다."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="container">
          <header style={{display:'flex',alignItems:'center',gap:12, padding:'16px 0'}}>
            <div style={{width:10,height:10,borderRadius:999,background:'linear-gradient(90deg,#39b7ff,#8a7dff)'}}/>
            <strong>운명을보는회사원</strong>
            <span style={{opacity:.6}}>Saju × Face • AI</span>
          </header>
          {children}
          <footer style={{opacity:.6, fontSize:12, padding:'40px 0'}}>
            © {new Date().getFullYear()} 운명을보는회사원 • Images via Unsplash/Pexels
          </footer>
        </div>
      </body>
    </html>
  );
}
