# Telzio Call Analysis

A service that processes and transcribes call recordings from Telzio phone system webhooks.

## Problem Solved

Call recordings from Telzio don't automatically get transcribed - only voicemails do. This service:

1. **Listens for Telzio webhooks** (`call_recording_ready` and `voicemail_received`)
2. **Downloads call recordings** when they become available
3. **Transcribes audio** using OpenAI Whisper or AssemblyAI
4. **Stores transcriptions** for later retrieval and analysis

## Features

- Webhook handler for Telzio events
- Automatic transcription of call recordings using OpenAI Whisper or AssemblyAI
- Uses Telzio's built-in transcription for voicemails when available
- Falls back to custom transcription for voicemails without transcriptions
- RESTful API for accessing transcriptions
- Job queue with retry logic
- Docker support for easy deployment

## Quick Start

### Prerequisites

- Node.js 18+
- OpenAI API key (for Whisper) or AssemblyAI API key
- Telzio account with webhooks configured

### Installation

```bash
npm install
```

### Configuration

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required environment variables:

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 3000) |
| `OPENAI_API_KEY` | OpenAI API key for Whisper transcription |
| `TRANSCRIPTION_PROVIDER` | `openai` or `assemblyai` |
| `STORAGE_PATH` | Path for storing transcriptions |

Optional:
| Variable | Description |
|----------|-------------|
| `TELZIO_API_KEY` | Telzio API key (for future API calls) |
| `TELZIO_WEBHOOK_SECRET` | Webhook secret for validation |
| `ASSEMBLYAI_API_KEY` | AssemblyAI API key (alternative provider) |

### Running

Development:
```bash
npm run dev
```

Production:
```bash
npm run build
npm start
```

Docker:
```bash
docker-compose up -d
```

## API Endpoints

### Webhook

- `POST /webhook` - Telzio webhook endpoint

### Health

- `GET /health` - Service health check

### Transcriptions

- `GET /api/transcriptions` - List all transcriptions
- `GET /api/transcriptions/:id` - Get transcription by ID
- `GET /api/transcriptions/call/:callId` - Get transcription by call ID
- `GET /api/stats` - Get processing statistics

## Telzio Webhook Configuration

Configure Telzio to send webhooks to your server:

1. Go to Telzio Dashboard > Settings > Webhooks
2. Add a new webhook with URL: `https://your-server.com/webhook`
3. Enable events: `call_recording_ready`, `voicemail_received`
4. Set format to JSON
5. Optionally configure authentication

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌──────────────────┐
│   Telzio    │────▶│  Webhook Handler │────▶│  Processing Queue│
│   Webhooks  │     │   (Express)      │     │                  │
└─────────────┘     └──────────────────┘     └────────┬─────────┘
                                                       │
                                                       ▼
                           ┌──────────────────────────────────────┐
                           │        Transcription Service         │
                           │  ┌──────────┐    ┌──────────────┐    │
                           │  │  OpenAI  │ or │  AssemblyAI  │    │
                           │  │  Whisper │    │              │    │
                           │  └──────────┘    └──────────────┘    │
                           └──────────────────────────────────────┘
                                                       │
                                                       ▼
                                              ┌───────────────┐
                                              │    Storage    │
                                              │  (JSON files) │
                                              └───────────────┘
```

## Event Processing

### call_recording_ready

When a call recording is ready:
1. Download the MP3 file from Telzio's URL
2. Send to transcription provider (OpenAI/AssemblyAI)
3. Store the transcription result

### voicemail_received

When a voicemail is received:
1. Check if Telzio provided a transcription
2. If yes, store it directly
3. If no, download the audio and transcribe it

## License

MIT
