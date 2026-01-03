# Wall Street 🔥💸💸

A high-conversion landing page for the Wall Street private creator community, designed to convert TikTok creators into community members.

![Wall Street Landing Page](./public/images/821baff5-7a67-4164-a8f1.jpeg)

## Features

- **Premium Dark Mode Design** - Glassmorphism cards with neon green/gold accents
- **Social Proof Carousel** - Real TikTok Creator Rewards screenshots
- **Mobile-First Responsive** - Optimized for all devices
- **WhatsApp Integration** - Direct CTA to join the community
- **SEO Optimized** - Open Graph metadata for social sharing

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide Icons** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/wall-street-landing.git
cd wall-street-landing
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles & design tokens
├── components/
│   ├── hero-section.tsx
│   ├── social-proof-section.tsx
│   ├── what-youre-joining-section.tsx
│   ├── how-it-works-section.tsx
│   ├── who-this-is-for-section.tsx
│   ├── authority-section.tsx
│   └── final-cta-section.tsx
└── public/
    └── images/             # Screenshot proofs & OG images
```

## Customization

### Update WhatsApp Link

Edit the CTA link in both `hero-section.tsx` and `final-cta-section.tsx`:

```tsx
href="https://chat.whatsapp.com/YOUR_INVITE_LINK"
```

### Change Colors

Modify the design tokens in `app/globals.css`:

```css
--primary: /* Your primary color */
--accent: /* Your accent color */
```

### Update Content

All copy is located in individual component files under `/components`. Edit the JSX directly to update text, statistics, or features.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [vercel.com](https://vercel.com)
3. Deploy with one click

### Build for Production

```bash
npm run build
npm start
```

## Performance

- Lighthouse Score: 95+ across all metrics
- Mobile-optimized with 44px+ touch targets
- Lazy-loaded images for fast initial load
- Smooth 60fps animations with Framer Motion

## License

MIT License - feel free to use this for your own projects

## Support

For questions or issues, reach out via WhatsApp or open an issue on GitHub.

---

Built with Next.js 16 & Tailwind CSS v4
