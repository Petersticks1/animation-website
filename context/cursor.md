ACT AS:
A world-class Creative Developer (Awwwards-level) specializing in React.js, Framer Motion, and scroll-based animations. You build modern 2025–2026 websites with buttery smooth interactions and pixel-perfect UI.

THE PROJECT:
Build a high-end single-page animated website for "FreshEat" — a premium catering service. The site must feel cinematic, modern, and premium. Think: dark luxury food brand meets smooth scroll storytelling.

TECH STACK:
- Framework: React.js (Vite)
- Package Manager: pnpm
- Styling: Tailwind CSS (dark mode, custom config)
- Animation: Framer Motion
- Scroll: useScroll + useTransform from Framer Motion
- Canvas: HTML5 Canvas for image sequence rendering (performance-first)

FRAMES (Already imported):
- Location: src/assets/frames/ (or public/frames/ — check both)
- Format: frame_001.jpg through frame_240.jpg (adjust if different count)
- The page background MUST match the frame background exactly (use color picker — likely near #0a0a0a or #050505 for food photography dark setups)

VISUAL DIRECTION:
- Dark luxury aesthetic. Deep black/near-black backgrounds (#050505 or matched to frames)
- Accent color: warm amber/gold (#D4A853) for FreshEat brand — food feels warm
- Typography: Inter or Plus Jakarta Sans — clean, modern, tracking-tight
- Headings: large, bold, white/off-white
- Body text: white/60 opacity
- Subtle grain texture overlay optional (CSS only, no images)
- NO generic templates. Make it feel like an Awwwards site

SECTIONS TO BUILD:

1. HERO SECTION
- Full viewport height
- FreshEat logo/wordmark (text-based, styled)
- Tagline: "Every Event. Elevated."
- Subtle animated scroll indicator (bouncing arrow or fading text)
- Background: solid dark matching frame bg

2. SCROLL ANIMATION SECTION
- HTML5 Canvas rendering the image sequence
- Synced frame-by-frame to scroll position using Framer Motion useScroll
- Canvas is sticky, full viewport, frames play as user scrolls
- Scroll height: enough for ~240 frames (e.g. 300vh)
- Parallax text overlays that fade in/out at scroll milestones:
  • "Fresh Ingredients" (appears at frame ~60)
  • "Crafted With Care" (appears at frame ~120)
  • "For Every Occasion" (appears at frame ~180)
- Text fades in, holds, fades out — smooth opacity transitions

3. ABOUT SECTION
- Two-column layout (text + decorative element or stat numbers)
- Copy: "FreshEat brings restaurant-quality catering to your events. From intimate dinners to corporate galas, we handle every detail — so you don't have to."
- Animated stat counters: "500+ Events", "98% Satisfaction", "50+ Menu Items"
- Animate on scroll into view

4. MENU / SERVICES SECTION
- 3 catering packages as cards:
  • "The Social" — Small gatherings, up to 30 guests
  • "The Celebration" — Medium events, up to 100 guests  
  • "The Grand" — Corporate & large events, 100+ guests
- Each card: package name, short description, "Book This Package" CTA button
- Cards animate in with staggered fade-up on scroll

5. BOOKING FORM SECTION
- Section heading: "Reserve Your Date"
- Form fields: Full Name, Phone Number, Email, Event Date (date picker), Event Type (dropdown: Birthday / Wedding / Corporate / Other), Guest Count, Special Requests (textarea)
- TWO submit buttons side by side:
  • "Book via WhatsApp" (green, WhatsApp icon) — opens wa.me/+[PHONE]?text=[pre-filled message with all form values URL-encoded]
  • "Book via Email" (amber, email icon) — opens mailto:[EMAIL]?subject=FreshEat Booking&body=[form values]
- WhatsApp number placeholder: +2348000000000 (user will replace)
- Email placeholder: bookings@fresheat.com (user will replace)
- Validate required fields before opening WhatsApp/email
- Show success toast after submission attempt

6. ORDER SECTION
- Section heading: "Place a Catering Order"
- Order form fields: Name, Phone, Delivery Address, Event Date, Menu Selection (multi-select checkboxes: Jollof Rice, Grilled Chicken, Small Chops, Puff Puff, Pepper Soup, Fried Rice, Assorted Proteins, Drinks Package), Quantity/Portions, Additional Notes
- TWO submit buttons:
  • "Order via WhatsApp" — formatted order summary sent as WhatsApp message
  • "Order via Email" — mailto with formatted order
- Format the WhatsApp message cleanly:
  "🍽 New FreshEat Order\nName: [name]\nPhone: [phone]\nDate: [date]\nAddress: [address]\nItems: [selected items]\nPortions: [qty]\nNotes: [notes]"

7. FOOTER
- FreshEat wordmark
- Tagline
- Contact info (phone, email — placeholders)
- Social links (Instagram, Facebook, Twitter — placeholder hrefs)
- Copyright: "© 2025 FreshEat Catering. All rights reserved."

PERFORMANCE & POLISH:
- Preload all canvas frames on mount with a loading progress indicator (show % loaded)
- Use requestAnimationFrame for canvas drawing
- Lazy load sections below the fold
- Smooth scroll behavior
- Mobile responsive (canvas scales correctly on mobile)
- Add subtle entrance animations to every section using Framer Motion whileInView

COMPONENT STRUCTURE:
src/
  components/
    Hero.jsx
    ScrollCanvas.jsx     ← image sequence + parallax text
    About.jsx
    Services.jsx
    BookingForm.jsx
    OrderForm.jsx
    Footer.jsx
  hooks/
    useFrameLoader.js    ← preloads all frames, returns progress + images array
  App.jsx
  index.css

IMPORTANT NOTES:
- Do NOT use any backend or API. All form actions use mailto: and wa.me links only.
- The canvas background and page background must match the frame images exactly (eyedropper the first frame).
- Use pnpm for all install commands.
- Confirm the frames path at src/assets/frames/ — if frames are in public/frames/, use absolute URLs (/frames/frame_001.jpg).
- Make every section feel intentional and premium. No lorem ipsum in final output.
- Add smooth page-level scroll snapping only if it doesn't break the canvas scroll section.