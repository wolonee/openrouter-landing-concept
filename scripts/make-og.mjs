import sharp from "sharp"

const font = "Helvetica Neue, Helvetica, Arial, sans-serif"
const mono = "Menlo, monospace"

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="streak" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f5b54a" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#f5b54a" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#f5b54a" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.72" cy="0.32" r="0.55">
      <stop offset="0" stop-color="#f5b54a" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#f5b54a" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="#08080a"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <g>
    <rect x="720" y="60"  width="3" height="510" fill="url(#streak)" opacity="0.7"/>
    <rect x="772" y="30"  width="2" height="570" fill="url(#streak)" opacity="0.5"/>
    <rect x="818" y="80"  width="4" height="470" fill="url(#streak)" opacity="0.85"/>
    <rect x="882" y="40"  width="2" height="550" fill="url(#streak)" opacity="0.5"/>
    <rect x="934" y="100" width="3" height="430" fill="url(#streak)" opacity="0.7"/>
    <rect x="1002" y="55" width="2" height="520" fill="url(#streak)" opacity="0.5"/>
    <rect x="1062" y="90" width="4" height="450" fill="url(#streak)" opacity="0.85"/>
    <rect x="1122" y="50" width="2" height="540" fill="url(#streak)" opacity="0.5"/>
  </g>

  <g transform="translate(80,78)">
    <rect x="0" y="0" width="34" height="34" rx="9" fill="#0f1013" stroke="#f5b54a" stroke-opacity="0.55" stroke-width="2"/>
    <circle cx="17" cy="17" r="7" fill="#f5b54a"/>
    <text x="48" y="25" font-family="${font}" font-size="26" font-weight="600" fill="#f4f5f7">OpenRouter</text>
  </g>

  <text x="80" y="322" font-family="${font}" font-size="94" font-weight="700" letter-spacing="-3" fill="#f4f5f7">Pick any model.</text>
  <text x="80" y="424" font-family="${font}" font-size="94" font-weight="700" letter-spacing="-3"><tspan fill="#6b6d76">Pay</tspan><tspan fill="#f4f5f7" dx="28">per token.</tspan></text>

  <text x="82" y="498" font-family="${font}" font-size="30" fill="#9a9ca4">Route to 300+ LLMs through one OpenAI-compatible endpoint.</text>

  <text x="82" y="574" font-family="${mono}" font-size="20" fill="#6b6d76">openrouter · concept</text>
</svg>
`

await sharp(Buffer.from(svg)).png().toFile("public/og.png")
console.log("public/og.png written")
