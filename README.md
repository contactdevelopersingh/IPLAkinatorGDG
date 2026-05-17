# IPL MindReader AI 🏏🧠

> **"Think of Any IPL Player. The AI Will Read Your Mind."**

IPL MindReader AI is a production-grade, AI-powered interactive game that guesses your favorite IPL legends using **probabilistic reasoning** and **adaptive questioning**. Powered by a sophisticated Bayesian probability engine, entropy-based question selection, and conversational AI — it provides a high-stakes "Game Show" experience with live metrics and immersive visuals.

## ✨ Key Features

### 🧠 AI Reasoning Engine
- **Bayesian Probability Engine** — Updates candidate probabilities in real-time after every answer
- **Entropy-Based Question Selection** — Picks the most informative question using Shannon entropy and information gain
- **Adaptive 3-Phase Strategy** — Broad splits → Targeted narrowing → Precision identification
- **Multi-Candidate Disambiguation** — Identifies questions that separate top candidates
- **Reasoning Trace** — AI explains *why* it made its prediction

### 🎯 Smart Questioning (≤ 8 Questions)
- Dynamic question generation based on remaining candidate pool
- Category-aware anti-repetition to keep sessions varied
- Memory-based learning from past games
- 70+ structured questions across 13 categories

### 🤖 Conversational AI
- **Groq (Llama 3.1 8B)** — Lightning-fast question rephrasing & reactions
- **Confidence-aware tone** — AI becomes more dramatic as confidence rises
- **Reasoning summaries** — Natural language explanation of predictions
- **Gemini 2.0 Flash** — Fallback beautification

### 📊 Live Analytics
- Real-time confidence meter
- Front-runner predictions
- Question progress tracking
- Category badges
- Player stats on reveal
- Session analytics & accuracy tracking

### 🎨 Premium UI
- Cinematic dark-mode stadium theme
- Glassmorphic panels with neon accents
- Animated card flip reveals
- DRS Review system
- Learning system for incorrect guesses
- Mobile-responsive design

## 🏗️ Architecture

```
┌──────────────────────────────────────────────┐
│                  Frontend                     │
│   page.jsx → useGameLoop → QuestionCard      │
│                            → GuessReveal     │
│                            → DRSModal        │
└─────────────────────┬────────────────────────┘
                      │ /api/akinator
┌─────────────────────▼────────────────────────┐
│              API Layer (Next.js)              │
│   route.js → Engine → AI Orchestrator        │
└──────┬──────────┬────────────┬───────────────┘
       │          │            │
   ┌───▼───┐ ┌───▼────┐ ┌────▼─────┐
   │Engine │ │  Groq  │ │  Gemini  │
   │       │ │  API   │ │   API    │
   │bayesian│ │(Llama) │ │ (Flash) │
   │entropy │ └────────┘ └──────────┘
   │select  │
   └───┬────┘
       │
   ┌───▼────────────┐
   │  Player DB     │
   │  (350+ players)│
   │  Question Bank │
   │  (70+ questions)│
   │  Memory Store  │
   └────────────────┘
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| AI (Primary) | Groq SDK (Llama 3.1 8B & 3.3 70B) |
| AI (Fallback) | Google Gemini 2.0 Flash |
| Logic | Bayesian Probabilistic Engine (JavaScript) |
| Styling | Custom CSS Design System |
| Data | 350+ IPL player profiles, 70+ questions |

## 📦 Installation & Setup

### 1. Prerequisites
- Node.js 18.17 or later
- npm or yarn

### 2. Clone and Install
```bash
git clone https://github.com/thecodingAdi/IPL-MindReader.git
cd IPL-MindReader
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory:
```env
# Required: Groq API Key (Primary AI)
GROQ_API_KEY=your_groq_api_key_here

# Optional: Gemini API Key (Fallback AI)
GEMINI_API_KEY=your_gemini_api_key_here
```

## 🏃 How to Run

### Development Mode
```bash
npm run dev
```
Access the game at [http://localhost:3000](http://localhost:3000).

### Production Build
```bash
npm run build
npm start
```

## 📁 Project Structure

```
IPL-MindReader/
├── app/
│   ├── api/
│   │   ├── akinator/route.js    # Main game API
│   │   ├── learn/route.js       # Learning system API
│   │   └── analytics/route.js   # Analytics API
│   ├── globals.css              # Design system
│   ├── layout.jsx               # App layout
│   └── page.jsx                 # Main game page
├── components/
│   ├── game/
│   │   ├── QuestionCard.jsx     # Question display
│   │   ├── GuessReveal.jsx      # Player reveal
│   │   ├── ConfidenceBoard.jsx  # Confidence ranking
│   │   └── DRSModal.jsx         # DRS review overlay
│   └── ui/
│       ├── Particles.jsx        # Background particles
│       └── StadiumLoader.jsx    # Loading animation
├── lib/
│   ├── engine/
│   │   ├── index.js             # Core reasoning engine
│   │   ├── bayesian.js          # Bayesian probability
│   │   ├── entropy.js           # Information theory
│   │   ├── selection.js         # Question selection
│   │   └── utils.js             # Engine utilities
│   ├── ai/
│   │   ├── index.js             # AI orchestrator
│   │   ├── groq.js              # Groq integration
│   │   ├── gemini.js            # Gemini integration
│   │   └── aiUtils.js           # AI utilities
│   ├── services/
│   │   ├── memoryService.js     # Memory persistence
│   │   └── analyticsService.js  # Analytics aggregation
│   └── constants.js             # Configuration
├── data/
│   ├── players.json             # 350+ IPL player database
│   ├── questions_structured.js  # 70+ question bank
│   └── memory.json              # Learning memory
└── hooks/
    └── useGameLoop.js           # Game state management
```

## 🌐 Deployment

Optimized for **Vercel**:
1. Push your code to GitHub
2. Connect repository to Vercel
3. Add environment variables (`GROQ_API_KEY`, optionally `GEMINI_API_KEY`)
4. Deploy!

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/akinator` | POST | Main game engine — returns next question or guess |
| `/api/learn` | POST | Records game outcome for learning |
| `/api/analytics` | GET | Returns aggregate game statistics |

---
Built with ❤️ for IPL Fans | Powered by AI Probabilistic Reasoning
