import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-brand-voice",
  "title": "AI Brand Voice - Codify brand tone guidelines, vocabulary rules, do/don't matrices, and copy calibration | Chuẩn hóa giọng điệu thương hiệu, quy tắc ngôn từ và bộ khung kiểm duyệt nội dung",
  "description": "Codify brand tone guidelines, vocabulary rules, do/don't matrices, and copy calibration. Chuẩn hóa giọng điệu thương hiệu, quy tắc ngôn từ và bộ khung kiểm duyệt nội dung. Target: Brand Teams, Copywriters / Đội thương hiệu, Người viết.",
  "prompts": [
    "Creating a Brand Voice & Tone Style Guide from scratch for a company, personal brand, or product line",
    "Onboarding new copywriters, agencies, or AI prompts so all channels sound like one unified brand",
    "Auditing existing website, ad, or support copy that feels robotic, inconsistent, or off-brand"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
