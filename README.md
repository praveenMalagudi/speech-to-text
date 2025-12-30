# Speech-to-Text Application

A real-time speech-to-text application built with vanilla JavaScript and the Web Speech API.

## Features

- 🎤 Real-time speech recognition
- 📊 Visual volume meter showing microphone input
- 💬 Instant transcription with interim results
- 🎨 Modern dark UI design
- 🔄 Continuous listening mode

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy your project

### Option 2: Using Vercel Website

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Vercel will automatically detect it's a Vite project
6. Click "Deploy"

## Browser Compatibility

This application uses the Web Speech API, which is best supported in:
- ✅ Google Chrome
- ✅ Microsoft Edge
- ⚠️ Safari (limited support)
- ❌ Firefox (not supported)

**Note:** Chrome or Edge browsers are recommended for the best experience.

## Usage

1. Click "Enable Microphone" button
2. Allow microphone permissions when prompted
3. Start speaking
4. Your speech will appear in real-time as green italic text (interim results)
5. Final transcribed text will appear in white
6. Click "Stop Listening" to stop the transcription

## Technical Details

- Built with Vite for fast development and optimized builds
- Uses Web Speech API for speech recognition
- Web Audio API for volume visualization
- Pure vanilla JavaScript (no frameworks)
