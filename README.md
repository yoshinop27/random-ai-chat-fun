# AI Chat Friend

A full-stack Next.js application featuring an intuitive chat interface where you can have conversations with an AI friend powered by OpenAI's LLM API.

## Features

- 💬 Real-time streaming chat responses
- 🎨 Modern, intuitive UI with Tailwind CSS
- 🌙 Dark mode support
- 📱 Responsive design (mobile-friendly)
- ⚡ Fast and smooth user experience
- 🔄 Session-based conversations (no database required)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```bash
OPENAI_API_KEY=your_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

- Type your message in the input field
- Press `Enter` to send (or click the Send button)
- Press `Shift + Enter` for a new line
- The AI will respond in real-time with streaming text

## Tech Stack

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenAI API** - LLM integration

## Project Structure

```
ai-fun/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API route for chat
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main chat page
├── components/
│   ├── ChatMessage.tsx           # Individual message component
│   ├── ChatInput.tsx             # Input component
│   └── ChatContainer.tsx         # Main chat container
├── lib/
│   └── openai.ts                 # OpenAI client utility
└── .env.local                    # Environment variables (create this)
```

## License

MIT
