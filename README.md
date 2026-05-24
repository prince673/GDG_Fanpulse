<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# 📡 FanPulse — Real-time Fan Sentiment AI

> **The Stadium Has a Heartbeat. We Measure It.**

[![GDG Hackathon](https://img.shields.io/badge/GDG-Hackathon%202025-blue?style=for-the-badge&logo=google)](https://gdg.community.dev)
[![Powered by Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?style=for-the-badge&logo=google)](https://aistudio.google.com)
[![Python](https://img.shields.io/badge/Python-3.11-green?style=for-the-badge&logo=python)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-teal?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

---

## 🎯 What is FanPulse?

FanPulse is an **AI-powered real-time fan sentiment analyzer** that listens to fan comments during live sports matches and transforms raw emotion into a live emotional scoreboard.

During any live match — football, cricket, basketball, tennis, or F1 — fans flood social media with raw, unfiltered emotion. FanPulse captures that energy, runs it through **Google Gemini AI** in real time, and answers the most important question in sports:

> **"Who's panicking right now — and who has the momentum?"**

Every comment is classified by emotion, team allegiance, and intensity. The result is a living, breathing pulse of the stadium crowd — visualized as pressure meters, momentum charts, and emotion heatmaps that update every 3 seconds.

---

## 🏆 Built For

**GDG Hackathon 2025 — Sports + AI Track**

This project is proudly built using **Google AI Studio** and the **Gemini API** — Google's most capable AI platform. Every architectural decision was made to maximize both technical depth and live demo impact.

---

## ✨ Features

### 🔴 Live Sentiment Engine
- Fan comments analyzed by **Google Gemini AI** in under 1 second per comment
- Classifies: sentiment score, emotion type, team allegiance, toxicity, intensity
- Keyword fallback engine ensures zero downtime during API latency spikes

### 📊 Fan Pressure Meter
- Two real-time semicircular gauges — one per team
- Tracks panic level, hype level, and dominant emotion
- Triggers **PANIC MODE** animation when pressure exceeds 85/100

### ⚡ Momentum Shift Predictor
- Live Chart.js line graph showing sentiment trajectory for both teams
- Fires a **MOMENTUM SHIFT** alert when fan sentiment crosses over
- 10-minute rolling window of emotional data

### 🔥 Emotion Heatmap
- 6 emotion categories tracked per team: Joy, Frustration, Panic, Hype, Rage, Hope
- Tiles pulse and resize in real time based on incoming comments
- Visual intensity scales with comment volume

### 💬 Live Comment Feed
- Auto-scrolling feed of latest 20 fan comments
- Each card shows: emotion badge, sentiment bar, key phrase, toxicity flag
- New comments slide in with smooth animation

### 🏟️ Match Event Alerts
- Simulated match events: GOAL, RED CARD, PENALTY, VAR CHECK, INJURY
- Full-width animated banners with sport-appropriate effects
- Goals trigger confetti animation, red cards flash the entire screen

### 🔍 Manual Comment Analyzer
- Type any comment and see Gemini AI analyze it instantly
- 5 pre-loaded "Quick Test" buttons with spicy fan comments
- Results appear in under 1 second — perfect for live demos

### 🏅 Multi-Sport Coverage

| Sport | Matches |
|-------|---------|
| ⚽ Football | Real Madrid vs Man City, India vs Brazil |
| 🏏 Cricket | India vs Australia T20, England vs Pakistan Test |
| 🏀 Basketball | Lakers vs Warriors, USA vs France Olympics |
| 🎾 Tennis | Djokovic vs Alcaraz — Wimbledon Final |
| 🏎️ Formula 1 | Verstappen vs Hamilton — Monaco GP |

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Backend** | Python 3.11 + FastAPI | REST API + WebSocket server |
| **AI Engine** | Google Gemini API (via Google AI Studio) | Real-time sentiment classification |
| **Gemini Model** | `gemini-1.5-flash` | Fast, cost-efficient inference |
| **Realtime** | FastAPI WebSockets | Live comment + stats streaming |
| **Frontend** | Vanilla JS + Tailwind CSS | Single-file responsive UI |
| **Charts** | Chart.js (CDN) | Momentum line chart + pie chart |
| **Data** | Mock Match Engine | Simulated live match data (no API limits) |
| **Fonts** | Rajdhani + Inter (Google Fonts) | Stadium scoreboard aesthetic |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    BROWSER (Judge)                   │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │  Match      │  │  Live        │  │  Manual    │  │
│  │  Selector   │  │  Dashboard   │  │  Analyzer  │  │
│  └──────┬──────┘  └──────┬───────┘  └─────┬──────┘  │
│         │   WebSocket    │    REST POST    │         │
└─────────┼────────────────┼─────────────────┼─────────┘
          │                │                 │
┌─────────▼────────────────▼─────────────────▼─────────┐
│                   FastAPI Server                      │
│  ┌──────────────────────────────────────────────────┐ │
│  │                   main.py                        │ │
│  │  GET /api/matches     WebSocket /ws/{match_id}   │ │
│  │  GET /api/match/{id}  POST /api/analyze-comment  │ │
│  └──────┬──────────────────────┬──────────────┬─────┘ │
│         │                      │              │       │
│  ┌──────▼──────┐  ┌────────────▼────┐  ┌──────▼────┐ │
│  │ sports_     │  │ match_          │  │sentiment  │ │
│  │ data.py     │  │ engine.py       │  │.py        │ │
│  │             │  │                 │  │           │ │
│  │ Static team │  │ Comment         │  │ Gemini    │ │
│  │ & match     │  │ generator +     │  │ API +     │ │
│  │ data        │  │ event simulator │  │ Fallback  │ │
│  └─────────────┘  └─────────────────┘  └─────┬─────┘ │
└────────────────────────────────────────────── ┼ ──────┘
                                                │
                                  ┌─────────────▼──────────────┐
                                  │   Google Gemini API        │
                                  │   (via Google AI Studio)   │
                                  │                            │
                                  │   Model: gemini-1.5-flash  │
                                  │                            │
                                  │   Input:  comment +        │
                                  │           match context    │
                                  │                            │
                                  │   Output: emotion,         │
                                  │   sentiment, toxicity      │
                                  └────────────────────────────┘
```

### Data Flow

```
Mock Engine generates comment (every 3s)
        ↓
FastAPI sends to sentiment.py
        ↓
Gemini API classifies: emotion + sentiment score + team allegiance
        ↓
WebSocket broadcasts result to all connected clients
        ↓
Frontend updates: gauge + heatmap + comment feed + chart
        ↓
Every 10s: aggregate stats_update event pushed
        ↓
Momentum chart redraws with new data point
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- A **Google Gemini API key** — get yours free at [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/fanpulse.git
cd fanpulse
```

### 2. Create Virtual Environment
```bash
python -m venv venv

# macOS / Linux
source venv/bin/activate

# Windows
venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Environment
Create a `.env` file in the project root:
```env
GEMINI_API_KEY=your_google_ai_studio_api_key_here
```

> 💡 Get your free API key at [aistudio.google.com](https://aistudio.google.com/app/apikey)
> ⚠️ Never commit your `.env` file. It's already in `.gitignore`.

### 5. Launch the Server
```bash
uvicorn main:app --reload --port 8000
```

### 6. Open FanPulse
```
http://localhost:8000
```

For the instant demo experience (auto-loads Real Madrid vs Man City):
```
http://localhost:8000/demo
```

---

## 📁 Project Structure

```
fanpulse/
│
├── main.py              # FastAPI app — REST endpoints + WebSocket server
│                        # Manages match sessions, streams events to clients
│
├── match_engine.py      # Mock match simulator
│                        # Generates 50+ realistic fan comments per sport
│                        # Fires random match events (GOAL, RED CARD, etc.)
│                        # Tracks rolling sentiment stats per team
│
├── sentiment.py         # AI sentiment engine
│                        # Google Gemini API integration via google-generativeai
│                        # Keyword-based fallback for low-latency resilience
│                        # Response caching to avoid duplicate API calls
│
├── sports_data.py       # Static sports data
│                        # All matches, teams, venues, colors, emojis
│                        # 9 matches across 5 sports
│
├── requirements.txt     # Python dependencies
├── .env                 # API keys (not committed)
├── .gitignore
│
└── static/
    └── index.html       # Complete frontend (single file)
                         # Tailwind CSS + Chart.js + Vanilla JS
                         # WebSocket client + all UI components
```

---

## 🤖 AI Integration — Google Gemini

### How Gemini Analyzes Each Comment

Every fan comment is sent to **Gemini 1.5 Flash** with full match context:

```python
import google.generativeai as genai

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-flash")

prompt = f"""
You are FanPulse AI — a sports emotion analyst.
Analyze this fan comment from a {sport} match ({team_a} vs {team_b}).
Current match state: {context}

Comment: "{comment}"

Respond ONLY with valid JSON, no markdown, no explanation:
{{
  "team_allegiance": "{team_a}|{team_b}|neutral",
  "sentiment": "positive|negative|neutral",
  "sentiment_score": <float -1.0 to 1.0>,
  "emotion": "joy|rage|panic|hope|frustration|disbelief|celebration|anxiety",
  "emotion_intensity": <integer 1-10>,
  "is_toxic": <boolean>,
  "key_phrase": "<3-5 word summary>",
  "momentum_signal": "rising|falling|stable"
}}
"""

response = model.generate_content(prompt)
result = json.loads(response.text)
```

### Why Gemini 1.5 Flash?

| Feature | Benefit for FanPulse |
|---------|----------------------|
| **Sub-second latency** | Comments analyzed before the next one arrives |
| **Free tier available** | Perfect for hackathon — no cost barrier |
| **Google AI Studio** | Easy key generation, usage dashboard, no credit card needed |
| **JSON mode support** | Structured output = reliable parsing, no hallucinated formats |
| **Large context window** | Can include full match history in the prompt |

### Example AI Output

```json
{
  "team_allegiance": "Real Madrid",
  "sentiment": "positive",
  "sentiment_score": 0.72,
  "emotion": "hope",
  "emotion_intensity": 8,
  "is_toxic": false,
  "key_phrase": "desperate urgency for victory",
  "momentum_signal": "rising"
}
```

### Fallback Engine

When Gemini API latency exceeds 3 seconds, FanPulse automatically switches to a fast keyword classifier:

```python
positive_words = ["come on", "yes", "goal", "amazing", "let's go", "great"]
negative_words = ["terrible", "awful", "shocking", "disgrace", "useless"]
panic_words    = ["over", "done", "finished", "nightmare", "disaster"]
```

The UI shows a **⚡ Fast Mode** badge so transparency is maintained. This ensures the dashboard never freezes during a live demo.

---

## 📡 WebSocket Events

FanPulse uses WebSockets for all real-time updates. Connect at:
```
ws://localhost:8000/ws/{match_id}
```

### Event Types

**`new_comment`** — fired every 3 seconds
```json
{
  "type": "new_comment",
  "comment": "That tackle was DISGRACEFUL 🤬",
  "author": "fan_user_4821",
  "timestamp": "78:23",
  "team": "Manchester City",
  "sentiment": {
    "emotion": "rage",
    "sentiment_score": -0.85,
    "emotion_intensity": 9,
    "is_toxic": false,
    "key_phrase": "outrage at foul play"
  }
}
```

**`stats_update`** — fired every 10 seconds
```json
{
  "type": "stats_update",
  "team_a_stats": {
    "fan_pressure": 72,
    "panic_level": 45,
    "hype_level": 68,
    "dominant_emotion": "hope",
    "sentiment_trend": [0.2, 0.4, 0.3, 0.6, 0.7],
    "comment_count": 234
  },
  "team_b_stats": { "..." },
  "momentum_team": "Real Madrid",
  "match_pulse": 87
}
```

**`match_event`** — fired randomly every 15–45 seconds
```json
{
  "type": "match_event",
  "event": "GOAL",
  "team": "Real Madrid",
  "minute": 78,
  "description": "GOOOAL! Real Madrid score! 2-1!"
}
```

---

## 🎨 UI Components

| Component | Description |
|-----------|-------------|
| **Fan Pressure Meter** | SVG semicircular gauge, animates smoothly on each update |
| **Emotion Heatmap** | 6-tile grid per team, pulses on new matching emotion |
| **Momentum Chart** | Chart.js line graph, 10-min rolling window, live updates |
| **Live Comment Feed** | Sliding cards, 20 max, auto-scroll with animation |
| **Match Event Banner** | Full-width alerts with sport-specific animations |
| **Manual Analyzer** | Instant Gemini analysis of user-typed comments |
| **Stats Sidebar** | Comment counter, peak moments, sentiment pie chart |

---

## 🎬 Demo Guide

> **For judges: visit `/demo` — everything starts automatically.**

### Step-by-Step Demo Flow (3 minutes)

**1. Auto-load (0:00)**
Visit `/demo` → Real Madrid vs Man City loads instantly. WebSocket connects, comments start flowing automatically.

**2. Watch the gauges (0:30)**
Point to the Fan Pressure Meters — City fans are panicking (trailing 1-2), Madrid fans are surging.

**3. Trigger a Goal (1:00)**
Click "Simulate GOAL" → Screen flashes gold, confetti fires, comment feed explodes with celebration and despair in real time.

**4. Show the Manual Analyzer (1:30)**
Type: *"This ref is an absolute JOKE 🤬"* → Hit Analyze → Show Gemini's rage classification appear instantly.

**5. Quick Test Buttons (2:00)**
Hit the 5 pre-loaded comments in sequence — show how the AI distinguishes panic vs joy vs toxicity with different scores.

**6. Switch sports (2:30)**
Jump to 🏎️ F1 Monaco GP → completely different comment style, language, and emotion patterns — demonstrating multi-sport versatility.

---

## 🌐 API Reference

### `GET /api/matches`
Returns all available matches grouped by sport.

### `GET /api/match/{match_id}`
Returns full details for a specific match.

### `POST /api/analyze-comment`
Analyzes a single comment using Gemini AI.

**Request:**
```json
{
  "comment": "WE'RE WINNING THE LEAGUE 🏆",
  "match_id": "match_001"
}
```

**Response:**
```json
{
  "team_allegiance": "Real Madrid",
  "sentiment": "positive",
  "sentiment_score": 0.95,
  "emotion": "celebration",
  "emotion_intensity": 10,
  "is_toxic": false,
  "key_phrase": "euphoric championship celebration",
  "momentum_signal": "rising"
}
```

### `GET /api/match/{match_id}/stats`
Returns current snapshot of live match stats.

### `WebSocket /ws/{match_id}`
Opens real-time event stream for a match.

---

## 🔮 Roadmap

### v1.0 — Hackathon (Current)
- [x] Mock match simulator across 5 sports
- [x] Google Gemini AI sentiment classification
- [x] Real-time WebSocket dashboard
- [x] Fan Pressure Meter + Emotion Heatmap
- [x] Momentum Shift Predictor
- [x] Manual comment analyzer with quick test buttons

### v2.0 — Post Hackathon
- [ ] Reddit API integration (r/soccer, r/cricket, r/nba)
- [ ] Real match data via ESPN or football-data.org API
- [ ] Historical sentiment replay — watch any past match's emotional arc
- [ ] Multi-language support (Spanish, Hindi, Portuguese)
- [ ] Toxic comment detection dashboard for moderation teams
- [ ] Upgrade to Gemini 1.5 Pro for deeper analysis

### v3.0 — Production
- [ ] YouTube Live chat integration
- [ ] Chrome Extension for overlay on any sports streaming page
- [ ] Mobile app (Flutter + Gemini API)
- [ ] Official team/club analytics dashboard
- [ ] Public API for third-party sports platforms

---

## 📦 Dependencies

```
fastapi==0.111.0              # Web framework + WebSocket support
uvicorn[standard]==0.29.0     # ASGI server
google-generativeai==0.5.4    # Google Gemini API SDK
python-dotenv==1.0.1          # Load GEMINI_API_KEY from .env
websockets==12.0              # WebSocket protocol support
```

Install all at once:
```bash
pip install -r requirements.txt
```

---

## 🧪 Running Tests

```bash
# Run all tests
pytest tests/

# Test Gemini sentiment engine
pytest tests/test_sentiment.py -v

# Test mock match engine
pytest tests/test_match_engine.py -v

# Test WebSocket connection
pytest tests/test_websocket.py -v
```

---

## 🤝 Contributing

Contributions are welcome! This project is open source.

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
# Open a Pull Request
```

---

## 📋 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Your API key from [Google AI Studio](https://aistudio.google.com/app/apikey) |

---

## ⚖️ License

MIT License — free to use, modify, and distribute.
See [LICENSE](LICENSE) for full text.

<div align="center">

**📡 FanPulse — Where AI Meets the Beautiful Game**

*Built with Google Gemini AI for GDG Hackathon 2025 | Sports + AI Track*

⭐ Star this repo if FanPulse impressed you!

</div>

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
