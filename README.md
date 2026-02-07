# NeonFrame Studio ⚡

A high-performance, cinematic landing page for a creative agency, built with **Next.js (App Router)**, **TypeScript**, and **TailwindCSS**.

## 🚀 Features

- **Scroll-Driven Animation**: 181-frame cinematic video sequence controlled by scroll position using customizable `<canvas>` rendering.
- **Progressive Asset Loading**: Smart preloading system that loads high-priority frames first, then streams the rest in the background. includes a 0-100% progress loader.
- **Premium UI/UX**: Dark-themed "cyberpunk" aesthetic with neon accents, glassmorphism effects, and smooth CSS transitions.
- **Responsive Design**: Fully responsive layout that works seamlessly across desktop, tablet, and mobile devices.
- **Performance Optimized**: Uses `requestAnimationFrame` for smooth rendering and optimized canvas scaling.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: HTML5 Canvas + Custom Scroll Logic

## 📂 Project Structure

```
neon-frame/
├── app/
│   ├── globals.css         # Global styles & Tailwind imports
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main landing page assembly
├── components/
│   ├── Navbar.tsx          # Sticky navigation with mobile menu
│   ├── ScrollFrameHero.tsx # Core canvas animation component
│   └── Sections/           # Content sections (Services, Work, Process, etc.)
├── lib/
│   ├── preloadFrames.ts    # Image preloading & caching logic
│   └── scrollUtils.ts      # Scroll-to-frame mapping utilities
└── public/
    └── frames/             # Sequence of 181 image frames
```

## ⚡ Installation Guide

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/neon-frame.git
   cd neon-frame
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## 🎨 Customization

- **Frame Sequence**: Replace images in `public/frames/` and update total count in `lib/preloadFrames.ts`.
- **Theme Colors**: Adjust `tailwind.config.ts` or `app/globals.css` to change the neon cyan/purple palette.
- **Text Overlays**: Edit `getTextContent()` in `components/ScrollFrameHero.tsx` to change the narrative.

---

**Built by Omkar** 🚀
