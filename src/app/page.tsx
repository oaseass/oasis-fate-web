import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="grid" style={{gap:24}}>
      <section className="hero card">
        <Image
          src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop"
          alt="space background"
          fill
          priority
          sizes="100vw"
          style={{objectFit:'cover'}}
        />
        <div className="hero-inner">
          <h1>사주와 관상으로 보는 나의 오늘</h1>
          <p>생년월일·출생시간과 관상 특징을 입력하면, AI가 동양 명리학과 관상학 관점을
            결합해 실용적인 조언을 제공합니다. (의료·법률 자문 아님)</p>
          <div style={{marginTop:16}}>
            <a className="btn" href="#analyze">지금 시작하기</a>
          </div>
        </div>
      </section>

      <section className="grid grid-2" id="analyze">
        <div className="card">
          <h2 style={{marginTop:0}}>① 사주 정보</h2>
          <form action="/api/analyze" method="post" className="grid" style={{gap:12}}>
            <label>생년월일 (예: 1982-06-14)</label>
            <input className="input" name="birthDate" placeholder="YYYY-MM-DD" required />
            <label>출생시간 (예: 18:00, 모르면 '모름')</label>
            <input className="input" name="birthTime" placeholder="HH:mm 또는 모름" />
            <label>출생지(도시/국가)</label>
            <input className="input" name="birthPlace" placeholder="예: 광주, 대한민국" />
            <label>관상 특징(텍스트)</label>
            <textarea name="faceNotes" rows={6} className="input" placeholder="예: 눈썹 짙고 일자형, 코끝 둥글고 코는 낮음, 입술 도톰, 광대 발달, 턱 각짐 등"/>
            <label>오늘의 질문(선택)</label>
            <input className="input" name="userQuestion" placeholder="예: 새 점포 오픈 적기? 파트너십 운?" />
            <button className="btn" style={{marginTop:6}} type="submit">AI 점사 받기</button>
          </form>
        </div>
        <aside className="card">
          <h2 style={{marginTop:0}}>디자인 레퍼런스 & 배경</h2>
          <p>Starlink의 미니멀/우주 무드에서 영감을 얻은 다크 테마.
            히어로 이미지는 Unsplash/Pexels의 무료 상업 라이선스 이미지를 사용합니다.
          </p>
          <ul style={{lineHeight:1.9}}>
            <li><Link href="https://starlink.com" target="_blank">Starlink.com</Link></li>
            <li><Link href="https://unsplash.com/license" target="_blank">Unsplash License</Link></li>
            <li><Link href="https://www.pexels.com/license/" target="_blank">Pexels License</Link></li>
          </ul>
          <p style={{opacity:.8}}>※ 개인정보·민감정보는 최소한으로 입력하고, 저장을 원치 않으면 브라우저 저장 버튼을 사용하지 마세요.</p>
        </aside>
      </section>
    </main>
  );
}
