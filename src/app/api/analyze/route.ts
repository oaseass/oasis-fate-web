import { NextRequest } from "next/server";
import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

export const runtime = "edge";

const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const birthDate = String(form.get("birthDate") || "");
  const birthTime = String(form.get("birthTime") || "");
  const birthPlace = String(form.get("birthPlace") || "");
  const faceNotes = String(form.get("faceNotes") || "");
  const userQuestion = String(form.get("userQuestion") || "");

  const system = `너는 사주명리(년/월/일/시의 천간지지, 오행/용신/희신 개념)와 관상학(눈/코/입/광대/턱/이마/인중/귀 등 특징)을
  결합해 실용적인 조언을 제시하는 한국어 상담가다. 절대 미신으로 단정하지 말고, 확률적 조언과 행동계획을 4단 형식으로 제공하라.
  ① 핵심 전제 ② 검증 근거 ③ 계산/판단(추정/가정 표기) ④ 한 줄 결론.
  법률·의료·투자 확정 조언은 피하고, 리스크·대안·현실 점검 목록을 함께 제시.`;

  const user = `사주 입력: ${birthDate} ${birthTime} ${birthPlace}\n관상 메모: ${faceNotes}\n질문: ${userQuestion}\n요청: 사주(명리)와 관상 신호를 교차검증해 오늘/이번 주 관점의 실천 조언을 4단 형식으로.`;

  const result = await streamText({
    model: openai("gpt-4o-mini"),
    system,
    prompt: user,
  });

  return result.toAIStreamResponse();
}
