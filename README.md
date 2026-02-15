<div align="center">

# Batch Alt-Text Generator

**Upload image batches and generate accurate, descriptive alt-text for accessibility compliance and SEO optimization.**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![OpenAI Vision API](https://img.shields.io/badge/OpenAI%20Vision%20API-333?style=flat-square) ![Sharp image processing](https://img.shields.io/badge/Sharp%20image%20processing-333?style=flat-square) ![AWS S3](https://img.shields.io/badge/AWS%20S3-333?style=flat-square) ![React Dropzone](https://img.shields.io/badge/React%20Dropzone-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-SaaS%20Platform-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-13%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Writing alt-text for hundreds of product images or blog photos is tedious and often skipped, creating accessibility violations and poor SEO.

## Who Is This For?

E-commerce managers, content editors, digital marketers, and web accessibility coordinators


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Drag-and-drop bulk processing that analyzes image content and generates context-aware descriptions mentioning colors, objects, and text visible**
- **Export CSV mappings of original filenames to alt-text with auto-suggested SEO-optimized renamed files for CMS bulk upload**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| OpenAI Vision API | Core dependency |
| Sharp image processing | Core dependency |
| AWS S3 | Core dependency |
| React Dropzone | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-batch-alt-text-generator.git
cd mvp-batch-alt-text-generator
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Drag-and-drop bulk processing that analyzes image content and generates context-aware descriptions mentioning colors, objects, and text visible**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Export CSV mappings of original filenames to alt-text with auto-suggested SEO-optimized renamed files for CMS bulk upload**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ⚠️ Needs attention |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 13/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
