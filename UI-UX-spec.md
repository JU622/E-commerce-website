# FlipMart UI/UX Design Specification

## 1. Introduction
This design specification covers the current UI/UX implementation of the FlipMart web app. It is intended for handoff to developers, designers, and QA.

---

## 2. Design Tokens
### Colors
- Primary: #2874f0
- Primary Dark: #0033a0
- Secondary: #fb641b
- Text dark: #212121
- Text light: #555
- Background light: #f1f3f6
- White: #ffffff
- Border: #d9dbe0
- Shadow: 0 2px 12px rgba(0,0,0,0.12)
- Shadow large: 0 12px 35px rgba(0,0,0,0.2)

### Typography
- Font family: Roboto, sans-serif
- Body font-size: 1rem
- Headings: bold with scale (2rem+)

### Spacing
- Base spacing: 1rem (16px)
- Container horizontal padding: 1rem
- Max content width: 1200px
- Card radius: 8-20px (components vary, default 12px)

---

## 3. Layout and Grid Rules
- `max-width: 1200px` centered sections:
  - nav container
  - hero
  - products
  - testimonials
- All major container wrappers: `margin: 0 auto; padding: 0 1rem;
- Responsive breakpoints:
  - 900px and below: mobile mode uses stacked layouts, drawer + bottom CTA

---

## 4. Components
### Navbar
- Sticky top with gradient (#2874f0 -> #0b66d6)
- Includes:
  - top strip (Explore Plus/Sell/Customer Care/Download App)
  - logo, search box, user/cart/hamburger icons
- Behavior:
  - `Categories` icon triggers mega menu hover
  - `mobileMenuBtn` opens slide-in mobile menu

### Search
- input with suggestions popover
- suggestions show as user types matching static suggestions
- click item populates input + triggers filter

### Mega menu
- Visible on hover over categories
- 4 sections with links
- `z-index` high to overlap content

### Hero
- slider with autoplay (5 sec) and dots
- CTA buttons styled as `cta-btn` with secondary color

### Product cards
- Cards in grid; reveal hover transform and shadow
- `Deal of the Day` ribbon for selected items

### Mobile bottom CTA
- Fixed at bottom on mobile (900px cutoff)
- CTA button to checkout

### Filter drawer (mobile)
- Slide-in from right with categories + price sort
- Apply filters to product grid via JS

### Cart modal
- Triggered via cart icon
- Detailed cart item management

---

## 5. Checkout and Payment
- `checkout.html` provides charge amount and provider selector
- uses backend `/api/create-session`, `/api/payment-status`, `/api/webhook`
- deep-link generation for Stripe/PayPal/Razorpay
- QR code via API and copy/open functions
- verification modal on success/failure

---

## 6. Accessibility
- All buttons are keyboard focusable
- inputs have labels
- popup modals should trap focus (future improvement)
- color contrast: primary blue on white (meets AA)

---

## 7. Behavioral patterns
- Persistent user login state in localStorage
- Cart persistence in localStorage
- Progressive enhancement for mobile navigation
- status messages for key actions (toast-like inline text)

---

## 8. Interaction details
- hover states, active states, transitions (0.2-0.3s ease)
- `cta-btn` hover	`transform: translateY(-2px)` and shadow
- sticky header + top nav interactions

---

## 9. Developer notes
- Keep `script.js` and `style.css` in sync with these token values.
- Add additional accessibility improvements: ARIA labels and focus rings.

