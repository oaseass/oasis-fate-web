# 운명을보는회사원 (Saju + Face Reading)

GitHub → Render 자동 배포형 Next.js 15 웹앱.
OpenAI API 키만 넣으면 온라인으로 바로 사용.

## 빠른 배포
1) 이 폴더를 새 GitHub 리포지토리(예: oasis-fate-web)에 업로드
2) Render → New → Web Service → 해당 리포지토리 선택
   - Build: `npm ci && npm run build`
   - Start: `npm start`
3) Environment 변수에 `OPENAI_API_KEY` 추가
4) 발급된 Render URL 접속

## 로컬 (선택)
```
npm i
npm run dev
```

라이선스: Unsplash/Pexels 이미지는 해당 라이선스 준수.
