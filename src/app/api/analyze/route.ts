// src/app/api/analyze/route.ts
// (SDK 우회: OpenAI Chat Completions를 fetch로 직접 호출 — 비스트리밍 단순버전)

import { NextRequest } from "next/server";

export const runtime = "nodejs"; // edge에서 막히면 이 줄 유지. (문제없으면 제거해도 됨)

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const birthDate = String(form.get("birthDate") || "");
  const birthTime = String(form.get("birthTime") || "");
  const birthPlace = String(form.get("birthPlace") || "");
  const faceNotes = String(form.get("faceNotes") || "");
  const userQuestion = String(form.get("userQuestion") || "");

  const system =
    "너는 사주명리(년/월/일/시의 천간지지, 오행/용신/희신)와 관상학(눈/코/입/광대/턱/이마/인중/귀 등)을 결합해 " +
    "실용적인 조언을 제공하는 상담가다. ①핵심 전제 ②검증 근거 ③계산/판단(추정/가정 표기) ④한 줄 결론 형식을 지켜라. " +
    "법률·의료·투자 확정 조언은 피하고 리스크·대안·현실 점검 목록을 함께 제시하라.";

  const user =
    `사주 입력: ${birthDate} ${birthTime} ${birthPlace}\n` +
    `관상 메모: ${faceNotes}\n` +
    `질문: ${userQuestion}\n` +
    `요청: 사주(명리)와 관상 신호를 교차검증해 오늘/이번 주 관점의 실천 조언을 4단 형식으로.`

  const resp = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.7,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ],
      stream: false
    })
  });

  if (!resp.ok) {
    const text = await resp.text();
    return new Response(`OpenAI API 오류: ${text}`, { status: 500 });
  }

  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content ?? "응답이 비어 있습니다.";
  return new Response(content, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
