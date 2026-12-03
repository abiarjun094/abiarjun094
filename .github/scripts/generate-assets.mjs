import fs from "node:fs";
import path from "node:path";

const ASSETS_DIR = path.resolve(process.cwd(), "assets");
const AVATAR_PATH = path.join(ASSETS_DIR, "avatar.jpg");
const AVATAR_DATA_URI = fs.existsSync(AVATAR_PATH)
  ? `data:image/jpeg;base64,${fs.readFileSync(AVATAR_PATH).toString("base64")}`
  : "";
const FONT_SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const FONT_MONO =
  "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

const THEMES = {
  dark: {
    bg: "#0D1117",
    card: "#131924",
    cardAlt: "#192231",
    pill: "#1E293B",
    pillBorder: "#334155",
    border: "#263143",
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    textSubtle: "#64748B",
    accent1: "#6366F1",
    accent2: "#22D3EE",
    emerald: "#10B981",
    gridDot: "#243042",
    glowOpacity: "0.18",
  },
  light: {
    bg: "#FFFFFF",
    card: "#F8FAFC",
    cardAlt: "#F1F5F9",
    pill: "#FFFFFF",
    pillBorder: "#CBD5E1",
    border: "#E2E8F0",
    text: "#0F172A",
    textMuted: "#475569",
    textSubtle: "#64748B",
    accent1: "#4F46E5",
    accent2: "#0891B2",
    emerald: "#059669",
    gridDot: "#CBD5E1",
    glowOpacity: "0.12",
  },
};

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildHeroSvg(mode) {
  const t = THEMES[mode];
  const roles = [
    "01  LLM-Assisted Code Diagnostics & FastAPI Pipelines",
    "02  Real-Time Computer Vision & Accessibility Tools",
    "03  Secure Java, Spring Boot & MySQL Backend Systems",
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="244" viewBox="0 0 880 244" fill="none">
  <defs>
    <linearGradient id="accentGrad" x1="0" y1="0" x2="880" y2="244" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accent1}"/>
      <stop offset="100%" stop-color="${t.accent2}"/>
    </linearGradient>
    <radialGradient id="ambientGlow" cx="85%" cy="20%" r="55%">
      <stop offset="0%" stop-color="${t.accent1}" stop-opacity="${t.glowOpacity}"/>
      <stop offset="60%" stop-color="${t.accent2}" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="${t.card}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.gridDot}" opacity="0.55"/>
    </pattern>
    <clipPath id="cardClip">
      <rect x="1" y="1" width="878" height="242" rx="16"/>
    </clipPath>
    <clipPath id="avatarClip">
      <rect x="714" y="40" width="116" height="116" rx="20"/>
    </clipPath>
    <style>
      @keyframes pulseDot {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.85); }
      }
      @keyframes roleCycle1 {
        0%, 28% { opacity: 1; transform: translateY(0); }
        33%, 95% { opacity: 0; transform: translateY(-6px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes roleCycle2 {
        0%, 28% { opacity: 0; transform: translateY(6px); }
        33%, 61% { opacity: 1; transform: translateY(0); }
        66%, 100% { opacity: 0; transform: translateY(-6px); }
      }
      @keyframes roleCycle3 {
        0%, 61% { opacity: 0; transform: translateY(6px); }
        66%, 95% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-6px); }
      }
      @keyframes bar1 { 0%, 100% { height: 12px; y: 15px; } 50% { height: 22px; y: 6px; } }
      @keyframes bar2 { 0%, 100% { height: 21px; y: 7px; } 50% { height: 10px; y: 18px; } }
      @keyframes bar3 { 0%, 100% { height: 16px; y: 12px; } 50% { height: 24px; y: 5px; } }
      @keyframes bar4 { 0%, 100% { height: 20px; y: 8px; } 50% { height: 11px; y: 17px; } }
      @keyframes bar5 { 0%, 100% { height: 11px; y: 16px; } 50% { height: 19px; y: 9px; } }
      .dot-live { transform-box: fill-box; transform-origin: center; animation: pulseDot 2.4s ease-in-out infinite; }
      .role1 { animation: roleCycle1 9s ease-in-out infinite; }
      .role2 { animation: roleCycle2 9s ease-in-out infinite; }
      .role3 { animation: roleCycle3 9s ease-in-out infinite; }
      .b1 { animation: bar1 2.1s ease-in-out infinite; }
      .b2 { animation: bar2 1.8s ease-in-out infinite; }
      .b3 { animation: bar3 2.4s ease-in-out infinite; }
      .b4 { animation: bar4 1.9s ease-in-out infinite; }
      .b5 { animation: bar5 2.2s ease-in-out infinite; }
    </style>
  </defs>

  <g clip-path="url(#cardClip)">
    <rect x="1" y="1" width="878" height="242" rx="16" fill="${t.card}"/>
    <rect x="1" y="1" width="878" height="242" fill="url(#dotGrid)"/>
    <rect x="1" y="1" width="878" height="242" fill="url(#ambientGlow)"/>
    <rect x="1" y="1" width="878" height="3" fill="url(#accentGrad)"/>
  </g>
  <rect x="1" y="1" width="878" height="242" rx="16" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Top Eyebrow Pill -->
  <rect x="36" y="28" width="386" height="28" rx="14" fill="${t.pill}" stroke="${t.pillBorder}" stroke-width="1"/>
  <circle class="dot-live" cx="54" cy="42" r="4" fill="${t.emerald}"/>
  <text x="68" y="46" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" letter-spacing="0.4">VIT VELLORE · M.TECH INTEGRATED SWE (2022–2027)</text>

  <!-- Language Pill -->
  <rect x="434" y="28" width="136" height="28" rx="14" fill="${t.pill}" stroke="${t.pillBorder}" stroke-width="1"/>
  <text x="502" y="46" text-anchor="middle" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="11" font-weight="500">TAMIL · ENGLISH</text>

  <!-- Name & Headline -->
  <text x="36" y="110" fill="${t.text}" font-family="${FONT_SANS}" font-size="40" font-weight="700" letter-spacing="-0.8">Abinanthan AJ</text>
  <text x="36" y="142" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="16" font-weight="400">Software Engineer building backend systems, clean APIs, and applied AI tools.</text>

  <!-- Divider inside Hero -->
  <line x1="36" y1="170" x2="674" y2="170" stroke="${t.border}" stroke-width="1"/>

  <!-- Animated Role Ticker -->
  <rect x="36" y="186" width="520" height="34" rx="8" fill="${t.cardAlt}" stroke="${t.border}" stroke-width="1"/>
  <text x="52" y="207" fill="${t.accent2}" font-family="${FONT_MONO}" font-size="12" font-weight="700">&gt;_</text>
  <text class="role1" x="76" y="207" fill="${t.text}" font-family="${FONT_MONO}" font-size="12.5">${escapeXml(roles[0])}</text>
  <text class="role2" x="76" y="207" fill="${t.text}" font-family="${FONT_MONO}" font-size="12.5">${escapeXml(roles[1])}</text>
  <text class="role3" x="76" y="207" fill="${t.text}" font-family="${FONT_MONO}" font-size="12.5">${escapeXml(roles[2])}</text>

  <!-- Compact Signal Visualizer -->
  <g transform="translate(568, 186)">
    <rect x="0" y="0" width="106" height="34" rx="8" fill="${t.cardAlt}" stroke="${t.border}" stroke-width="1"/>
    <rect class="b1" x="23" y="12" width="6" height="14" rx="3" fill="url(#accentGrad)"/>
    <rect class="b2" x="36" y="7" width="6" height="21" rx="3" fill="url(#accentGrad)"/>
    <rect class="b3" x="49" y="10" width="6" height="17" rx="3" fill="url(#accentGrad)"/>
    <rect class="b4" x="62" y="8" width="6" height="20" rx="3" fill="url(#accentGrad)"/>
    <rect class="b5" x="75" y="14" width="6" height="12" rx="3" fill="url(#accentGrad)"/>
  </g>

  <!-- Right Bento Portrait Card -->
  <rect x="700" y="26" width="144" height="194" rx="18" fill="${t.cardAlt}" stroke="${t.border}" stroke-width="1"/>
  <rect x="712" y="38" width="120" height="120" rx="22" fill="url(#accentGrad)" opacity="0.9"/>
  <rect x="714" y="40" width="116" height="116" rx="20" fill="#FFFFFF"/>
  ${AVATAR_DATA_URI ? `<image x="714" y="40" width="116" height="116" href="${AVATAR_DATA_URI}" clip-path="url(#avatarClip)" preserveAspectRatio="xMidYMid slice"/>` : ""}
  <rect x="714" y="40" width="116" height="116" rx="20" stroke="${t.border}" stroke-width="1"/>
  <circle cx="822" cy="148" r="7" fill="${t.cardAlt}"/>
  <circle class="dot-live" cx="822" cy="148" r="4.5" fill="${t.emerald}"/>
  <text x="772" y="182" text-anchor="middle" fill="${t.text}" font-family="${FONT_MONO}" font-size="11.5" font-weight="700">CGPA 7.10</text>
  <text x="772" y="201" text-anchor="middle" fill="${t.accent2}" font-family="${FONT_MONO}" font-size="10.5" font-weight="600">AWS CERTIFIED</text>
</svg>`;
}

function buildMarqueeSvg(mode) {
  const t = THEMES[mode];
  const items = [
    "Python",
    "FastAPI",
    "Java",
    "Spring Boot",
    "Spring Security",
    "React",
    "OpenCV",
    "TensorFlow",
    "PyTorch",
    "MySQL",
    "Docker",
    "REST APIs",
    "Webhooks",
    "AI Agents",
    "AWS",
    "Google Apps Script",
    "Git & GitHub",
  ];

  const gap = 12;
  let cursor = 0;
  const pills = items.map((label) => {
    const w = Math.ceil(label.length * 7.6 + 34);
    const pill = { label, x: cursor, w };
    cursor += w + gap;
    return pill;
  });
  const trackWidth = cursor;

  const renderGroup = (offsetX) =>
    pills
      .map(
        ({ label, x, w }) => `
    <g transform="translate(${x + offsetX}, 14)">
      <rect width="${w}" height="34" rx="17" fill="${t.pill}" stroke="${t.pillBorder}" stroke-width="1"/>
      <circle cx="14" cy="17" r="3" fill="${t.accent2}"/>
      <text x="24" y="21" fill="${t.text}" font-family="${FONT_MONO}" font-size="12" font-weight="500">${escapeXml(label)}</text>
    </g>`
      )
      .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="62" viewBox="0 0 880 62" fill="none">
  <defs>
    <linearGradient id="fadeMaskGrad" x1="0" y1="0" x2="880" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="white" stop-opacity="0"/>
      <stop offset="8%" stop-color="white" stop-opacity="1"/>
      <stop offset="92%" stop-color="white" stop-opacity="1"/>
      <stop offset="100%" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="edgeFade">
      <rect x="0" y="0" width="880" height="62" fill="url(#fadeMaskGrad)"/>
    </mask>
    <style>
      @keyframes marqueeScroll {
        0% { transform: translateX(0px); }
        100% { transform: translateX(-${trackWidth}px); }
      }
      .track {
        animation: marqueeScroll 32s linear infinite;
      }
    </style>
  </defs>
  <rect x="1" y="1" width="878" height="60" rx="12" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
  <g mask="url(#edgeFade)">
    <g class="track">
      ${renderGroup(0)}
      ${renderGroup(trackWidth)}
    </g>
  </g>
</svg>`;
}

function buildDividerSvg(mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="16" viewBox="0 0 880 16" fill="none">
  <defs>
    <linearGradient id="beam" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accent1}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.accent2}" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="${t.accent1}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="lineClip">
      <rect x="0" y="7" width="880" height="2" rx="1"/>
    </clipPath>
    <style>
      @keyframes sweep {
        0% { transform: translateX(-180px); }
        100% { transform: translateX(880px); }
      }
      .beam { animation: sweep 4.5s ease-in-out infinite; }
    </style>
  </defs>
  <rect x="0" y="7.5" width="880" height="1" fill="${t.border}"/>
  <g clip-path="url(#lineClip)">
    <rect class="beam" x="0" y="7" width="180" height="2" fill="url(#beam)"/>
  </g>
</svg>`;
}

function renderTagPills(tags, startX, y, theme) {
  let x = startX;
  return tags
    .map((tag) => {
      const w = Math.ceil(tag.length * 7.2 + 20);
      const svg = `
    <g transform="translate(${x}, ${y})">
      <rect width="${w}" height="24" rx="6" fill="${theme.pill}" stroke="${theme.pillBorder}" stroke-width="1"/>
      <text x="${w / 2}" y="15.5" text-anchor="middle" fill="${theme.textMuted}" font-family="${FONT_MONO}" font-size="11" font-weight="500">${escapeXml(tag)}</text>
    </g>`;
      x += w + 8;
      return svg;
    })
    .join("");
}

function buildProjectSvg(project, mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="154" viewBox="0 0 880 154" fill="none">
  <defs>
    <linearGradient id="accentGrad" x1="0" y1="0" x2="220" y2="154" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accent1}"/>
      <stop offset="100%" stop-color="${t.accent2}"/>
    </linearGradient>
    <style>
      @keyframes scanMove {
        0%, 100% { transform: translateY(0px); opacity: 0.9; }
        50% { transform: translateY(44px); opacity: 0.45; }
      }
      @keyframes wavePulse {
        0%, 100% { transform: scaleY(0.45); }
        50% { transform: scaleY(1); }
      }
      @keyframes ringPulse {
        0%, 100% { r: 16; opacity: 0.55; }
        50% { r: 22; opacity: 0.15; }
      }
      .scan { animation: scanMove 2.8s ease-in-out infinite; }
      .w1 { transform-box: fill-box; transform-origin: center; animation: wavePulse 1.3s ease-in-out infinite; }
      .w2 { transform-box: fill-box; transform-origin: center; animation: wavePulse 1.0s ease-in-out 0.2s infinite; }
      .w3 { transform-box: fill-box; transform-origin: center; animation: wavePulse 1.5s ease-in-out 0.4s infinite; }
      .w4 { transform-box: fill-box; transform-origin: center; animation: wavePulse 1.1s ease-in-out 0.1s infinite; }
      .ring { animation: ringPulse 2.4s ease-in-out infinite; }
    </style>
  </defs>

  <rect x="1" y="1" width="878" height="152" rx="14" fill="${t.card}" stroke="${t.border}" stroke-width="1.2"/>
  <rect x="1" y="20" width="3.5" height="114" rx="1.75" fill="url(#accentGrad)"/>

  <!-- Left Content -->
  <text x="28" y="34" fill="${t.accent2}" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.8">${escapeXml(project.eyebrow)}</text>
  <text x="28" y="64" fill="${t.text}" font-family="${FONT_SANS}" font-size="22" font-weight="700" letter-spacing="-0.3">${escapeXml(project.title)}</text>
  <text x="28" y="90" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="14">${escapeXml(project.summary)}</text>

  ${renderTagPills(project.tags, 28, 108, t)}

  <!-- Right Preview Module -->
  <rect x="644" y="20" width="212" height="114" rx="10" fill="${t.cardAlt}" stroke="${t.border}" stroke-width="1"/>
  <text x="660" y="42" fill="${t.textSubtle}" font-family="${FONT_MONO}" font-size="10.5" font-weight="600">${escapeXml(project.metricLabel)}</text>
  <text x="660" y="68" fill="${t.text}" font-family="${FONT_SANS}" font-size="19" font-weight="700">${escapeXml(project.metricValue)}</text>
  ${project.visual(t)}
</svg>`;
}

const PROJECTS = [
  {
    file: "project-codalis",
    eyebrow: "01 · AI DIAGNOSTICS",
    title: "Codalis AI — Intelligent Code Analysis",
    summary: "Static analysis and LLM pipeline identifying root causes across 100% of scanned files.",
    tags: ["Python", "FastAPI", "LLMs", "Docker", "React"],
    metricLabel: "REVIEW IMPACT",
    metricValue: "60% Faster",
    visual: (t) => `
      <rect x="660" y="84" width="180" height="36" rx="6" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
      <line x1="670" y1="96" x2="770" y2="96" stroke="${t.textSubtle}" stroke-width="2" stroke-linecap="round"/>
      <line x1="670" y1="106" x2="820" y2="106" stroke="${t.accent1}" stroke-width="2" stroke-linecap="round"/>
      <rect class="scan" x="662" y="76" width="176" height="2" fill="${t.accent2}"/>
    `,
  },
  {
    file: "project-accessibility",
    eyebrow: "02 · COMPUTER VISION & TTS",
    title: "AI Virtual Assistant & Accessibility Tool",
    summary: "Hands-free desktop navigation via hand/head tracking paired with multi-voice TTS.",
    tags: ["Python", "OpenCV", "TensorFlow", "PyTorch"],
    metricLabel: "TRACKING PIPELINE",
    metricValue: "30+ FPS Live",
    visual: (t) => `
      <g transform="translate(660, 84)">
        <rect width="180" height="36" rx="6" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
        <rect class="w1" x="28" y="8" width="5" height="20" rx="2.5" fill="${t.accent1}"/>
        <rect class="w2" x="44" y="6" width="5" height="24" rx="2.5" fill="${t.accent2}"/>
        <rect class="w3" x="60" y="9" width="5" height="18" rx="2.5" fill="${t.accent1}"/>
        <rect class="w4" x="76" y="7" width="5" height="22" rx="2.5" fill="${t.accent2}"/>
        <rect class="w2" x="92" y="10" width="5" height="16" rx="2.5" fill="${t.accent1}"/>
        <rect class="w1" x="108" y="6" width="5" height="24" rx="2.5" fill="${t.accent2}"/>
        <text x="126" y="22" fill="${t.emerald}" font-family="${FONT_MONO}" font-size="10.5" font-weight="600">MP3</text>
      </g>
    `,
  },
  {
    file: "project-storage",
    eyebrow: "03 · SECURITY & BACKEND",
    title: "Secure File Storage System",
    summary: "Multi-user encrypted file platform with RBAC, BCrypt auth, and MySQL audit logs.",
    tags: ["Java", "Spring Boot", "Spring Security", "MySQL"],
    metricLabel: "RELIABILITY",
    metricValue: "AES-256 · 99.9%",
    visual: (t) => `
      <g transform="translate(660, 84)">
        <rect width="180" height="36" rx="6" fill="${t.card}" stroke="${t.border}" stroke-width="1"/>
        <circle class="ring" cx="28" cy="18" r="14" stroke="${t.emerald}" stroke-width="1.5" fill="none"/>
        <circle cx="28" cy="18" r="5" fill="${t.emerald}"/>
        <text x="52" y="22" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="11">RBAC + AUDIT LOGS</text>
      </g>
    `,
  },
];

function buildCredentialsSvg(mode) {
  const t = THEMES[mode];
  const cards = [
    {
      x: 0,
      label: "EDUCATION",
      title: "VIT Vellore",
      line1: "M.Tech Integrated SWE",
      line2: "2022 – 2027 · CGPA 7.10",
    },
    {
      x: 298,
      label: "CLOUD",
      title: "AWS Certified",
      line1: "Cloud Practitioner",
      line2: "Solutions Arch. (Forage)",
    },
    {
      x: 596,
      label: "VERIFIED SKILLS",
      title: "HackerRank &amp; SE",
      line1: "SQL (Intermediate)",
      line2: "Python &amp; Java · Forage SE",
    },
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="126" viewBox="0 0 880 126" fill="none">
  ${cards
    .map(
      (c) => `
  <g transform="translate(${c.x}, 0)">
    <rect x="1" y="1" width="282" height="124" rx="12" fill="${t.card}" stroke="${t.border}" stroke-width="1.2"/>
    <text x="20" y="28" fill="${t.accent2}" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="0.8">${c.label}</text>
    <text x="20" y="56" fill="${t.text}" font-family="${FONT_SANS}" font-size="18" font-weight="700">${c.title}</text>
    <text x="20" y="82" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="13">${c.line1}</text>
    <text x="20" y="102" fill="${t.textSubtle}" font-family="${FONT_MONO}" font-size="11.5">${c.line2}</text>
  </g>`
    )
    .join("")}
</svg>`;
}

function writeAsset(filename, content) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.writeFileSync(path.join(ASSETS_DIR, filename), content, "utf8");
}

for (const mode of ["dark", "light"]) {
  writeAsset(`hero-${mode}.svg`, buildHeroSvg(mode));
  writeAsset(`marquee-${mode}.svg`, buildMarqueeSvg(mode));
  writeAsset(`divider-${mode}.svg`, buildDividerSvg(mode));
  writeAsset(`credentials-${mode}.svg`, buildCredentialsSvg(mode));
  for (const project of PROJECTS) {
    writeAsset(`${project.file}-${mode}.svg`, buildProjectSvg(project, mode));
  }
}

console.log("Generated dark and light SVG assets in assets/.");
