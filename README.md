# Ihatepdf
Ihatepdf is a browser-first PDF toolkit for editing, converting, securing, and organizing PDFs without sending files to a server.

![Ihatepdf Screenshot](Demo.png)

## What It Does
- Merge, split, reorder, rotate, and remove pages
- Convert PDFs to images, text, and ZIP bundles
- Build PDFs from image files
- Compress and repair documents
- Protect, unlock, watermark, and scrub metadata
- Add page numbers, crop pages, sign files, fill forms, and redact content

## Privacy
All processing is intended to happen locally in the browser. Files stay on the device instead of being uploaded to a hosted backend.

## Stack
- React
- TypeScript
- Vite
- Tailwind CSS
- pdf-lib
- PDF.js

## Local Development
```bash
npm install
npm run dev
```

## Repository Layout
- `src/` contains the current React app
- `PdfEditor/` contains the in-progress Next.js port

## License
MIT
