# NebulaCall - Free International Web VoIP Dialer

A next-generation browser VoIP calling web application inspired by iEvaPhone, featuring an authentic smartphone chassis design, WebRTC voice streaming, Web Audio API DTMF tone generation, NebulaProxy rotating proxy exit node routing, and extensive international calling support with Bangladesh district landline area codes.

## ✨ Key Features

- **Realistic Smartphone Chassis:** Designed with metallic brushed edges, ear speaker grill, notch camera, battery/network HUD, and responsive keypad.
- **Web Audio DTMF Tone Synthesis:** Generates authentic dual-tone multi-frequency acoustic sine waves on keypad press (0-9, *, #) with responsive haptic visual feedback.
- **NebulaProxy Rotating Exit Node Fabric:**
  - Route voice signaling and SIP INVITE through 7 global exit nodes:
    - `⚡ Auto (Lowest Latency / Flaregun)`
    - `🇺🇸 US East (AzureServ Virginia - Residential)`
    - `🇩🇪 Germany (Proxium Frankfurt - Dedicated)`
    - `🇳🇱 Netherlands (Proxium Amsterdam - Dedicated)`
    - `🇵🇱 Poland (Proxium Warsaw - Dedicated)`
    - `🇬🇧 United Kingdom (London - High-Bandwidth)`
    - `🇸🇬 Singapore (Asia Gateway - Direct Interconnect)`
  - Bypasses carrier VoIP throttling and ISP DPI blocks while ensuring complete anonymity.
- **Comprehensive International Country Support:**
  - Over 100 countries supported with ISO flags, international dial codes (`+880`, `+1`, `+44`, `+971`, `+966`, `+91`, etc.), live search, and number formatting.
- **Bangladesh Telecom & District Area Code Directory:**
  - Includes landline prefix codes for Dhaka (02), Chittagong (031), Sylhet (0821), Khulna (041), Rajshahi (0721), Barisal (0431), Bogra (051), and more.
  - Formats 11-digit mobile numbers for Grameenphone (`017`, `013`), Banglalink (`019`, `014`), Robi (`018`), Airtel (`016`), and Teletalk (`015`).
- **Call State Engine:**
  - Full state transition: `Idle` -> `Route Negotiation` -> `Ringing` -> `In-Call (Timer & Visualizer)` -> `Ended`.
- **Subpages & Authentication:**
  - Core Dialer
  - NebulaProxy Exit Nodes telemetry with live Ping Test
  - Global Coverage & 100% Free Rates
  - Bangladesh Landline Area Codes with live filter
  - How It Works protocol breakdown
  - Auth Modal (Sign in / Sign up to unlock 20 daily calls)

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install # or npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🛠️ Tech Stack

- **Framework:** React 18, Vite, TypeScript
- **Styling:** Tailwind CSS, Lucide Icons, Plus Jakarta Sans
- **Audio & Media:** Web Audio API (Dual-Frequency Oscillators), WebRTC API
- **Networking:** NebulaProxy / Proxium / AzureServ rotating exit nodes
