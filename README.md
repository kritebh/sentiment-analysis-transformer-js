# ✨ Sentiment Analysis - On-Device ML Demo

A lightweight demonstration of running machine learning models **directly in the browser** using [Transformers.js](https://huggingface.co/docs/transformers.js). This project showcases how you can perform sentiment analysis entirely on the client-side without needing a backend server.

![Sentiment Analysis](./screenshot.png)

## ✨ Features

- 🚀 **Zero server dependency** - ML inference runs entirely in the browser
- 🔒 **Privacy-first** - Your data never leaves your device
- ⚡ **Fast** - Powered by Transformers.js and WebAssembly

## 🛠️ Tech Stack

- **Transformers.js** - HuggingFace's library for running transformer models in the browser
- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** - No heavy frameworks needed
- **CSS3** - Modern styling with gradients and animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to the local server URL (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## 📖 How It Works

1. **User Input** - Enter any text you want to analyze
2. **Model Loading** - On first use, Transformers.js downloads and caches the sentiment analysis model
3. **Inference** - The model runs directly in your browser to analyze the sentiment
4. **Results** - Get instant feedback with sentiment label (Positive/Negative/Neutral) and confidence score

## 📝 Code Structure

```
sentiment-analysis/
├── index.html          # Main HTML structure
├── src/
│   ├── main.js        # Core logic (~100 lines)
│   └── style.css      # Styling
└── package.json       # Dependencies
```
