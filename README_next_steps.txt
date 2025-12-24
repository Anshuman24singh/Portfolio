HOW TO RUN (simple):
1) Open a terminal in this folder
2) npm install
3) npm run dev
4) Open http://localhost:3000

What changed:
- Smaller headings in Hero (text-7xl -> text-5xl, text-6xl -> text-4xl, text-5xl -> text-3xl)
- Added ChatWidget (components/ChatWidget.tsx)
- Added /api/chat endpoint (app/api/chat/route.ts)
- Inserted <ChatWidget /> in app/page.tsx under the main content

Customize:
- Edit placeholder answer in app/api/chat/route.ts
- Tweak font sizes further by adjusting Tailwind classes in components/Hero.tsx
