# AI Brand Voice

> **EN:** Codify brand tone guidelines, vocabulary rules, do/don't matrices, and copy calibration | **VI:** Chuẩn hóa giọng điệu thương hiệu, quy tắc ngôn từ và bộ khung kiểm duyệt nội dung
> **Target Users / Đối tượng:** Brand Teams, Copywriters / Đội thương hiệu, Người viết | **Group:** Global Bilingual | **Categories:** `Marketing, Writing, Business`

Codify brand tone guidelines, vocabulary rules, do/don't matrices, and copy calibration. Chuẩn hóa giọng điệu thương hiệu, quy tắc ngôn từ và bộ khung kiểm duyệt nội dung.

---

## When to Use / Khi nào sử dụng

- Creating a Brand Voice & Tone Style Guide from scratch for a company, personal brand, or product line.
- Onboarding new copywriters, agencies, or AI prompts so all channels sound like one unified brand.
- Auditing existing website, ad, or support copy that feels robotic, inconsistent, or off-brand.
- Calibrating how brand tone flexes between celebratory moments, product education, and crisis/apology replies.

## Workflow / Quy trình thực hiện

1. **Score the 4-Dimension Voice Slider / Định vị Thước đo Giọng điệu 4 chiều**:
2. **Define 3-4 Core Voice Pillars / Xác định 3-4 Trụ cột Giọng điệu**:
3. **Build the Lexicon & Grammar Rules / Xây dựng Từ điển & Quy tắc Ngữ pháp**:
4. **Map Situational Tone Matrix / Ma trận Điều chỉnh theo Tình huống**:
5. **Run Before/After Copy Calibration / Hiệu chỉnh Mẫu Trước & Sau**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-brand-voice/SKILL.md](./skills/ai-brand-voice/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-brand-voice/references/templates.md](./skills/ai-brand-voice/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-brand-voice.git
```

### Antigravity (Plugin)
Copy `ai-brand-voice/` into your plugins directory / Chép thư mục `ai-brand-voice/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-brand-voice\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-brand-voice/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-brand-voice/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-brand-voice/SKILL.md` and bilingual templates in `skills/ai-brand-voice/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Creating a Brand Voice & Tone Style Guide from scratch for a company, personal brand, or product line"*
- *"Onboarding new copywriters, agencies, or AI prompts so all channels sound like one unified brand"*
- *"Auditing existing website, ad, or support copy that feels robotic, inconsistent, or off-brand"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
