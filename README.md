# SnapEntry — Student ID Card Scanner (PWA)
Live demo: https://68fcb2fed481852279d80db2--extraordinary-babka-020a73.netlify.app/

A lightweight Progressive Web App to capture and extract information from student ID cards using the device camera and OCR. Built with Vite, React, TypeScript and Tailwind CSS — optimized for mobile-first scanning and quick exports.

## Features

- Fast camera capture with an integrated cropper and preview.
- OCR powered by `tesseract.js` to extract text from ID cards.
- History view to keep previously scanned entries.
- Clean, responsive UI components (shadcn/ui + Radix primitives).
- PWA-ready structure (installable and works offline for core UI).

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS
- tesseract.js for OCR
- Radix UI primitives and shadcn-style components
- React Router, React Query

## Live demo
Open the app in a mobile browser for the best experience: the camera capture and PWA install flow are optimized for mobile.

## Getting started

Prerequisites

- Node (14+) or Bun
- Git (optional)

Install dependencies

Using Bun:

```bash
bun install
```

Using npm / pnpm:

```bash
npm install
# or
pnpm install
```

Run the dev server

```bash
npm run dev
# or with Bun
bun run dev
```

Build for production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

## Usage

1. Open the app on a device with a camera (mobile recommended).
2. Go to the Scan/Entry page and allow camera access.
3. Use the capture UI to take a photo and crop the ID.
4. The app runs OCR and presents extracted fields which you can edit and save to history.

## Important files

- Main entry: [src/main.tsx](src/main.tsx)
- App shell: [src/App.tsx](src/App.tsx)
- Camera + capture: [src/components/CameraCapture.tsx](src/components/CameraCapture.tsx)
- Image cropper: [src/components/ImageCropper.tsx](src/components/ImageCropper.tsx)
- Scan UI page: [src/pages/ScanPage.tsx](src/pages/ScanPage.tsx)
- History page: [src/pages/HistoryPage.tsx](src/pages/HistoryPage.tsx)
- Utility helpers: [src/lib/utils.ts](src/lib/utils.ts)

## Development notes

- OCR: look at `tesseract.js` usage where images are passed for recognition.
- UI: components are located in `src/components/ui` and follow shadcn/Radix patterns.
- If you add native device capabilities, test across browsers — camera constraints vary.

## Contributing

Contributions are welcome. Open an issue or a PR describing the change. Keep changes focused and include a short description and screenshots when relevant.

## License & Contact

This repository is created by Ritik Raj. For questions or collaboration, open an issue or reach out via the contact details in the repository author profile.
