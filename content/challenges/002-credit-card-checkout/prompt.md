# 002 — Credit Card Checkout

## Prompt

Design a credit card checkout form with a live card preview on top.

**Card preview (front):**

- 200px tall, dark gradient (zinc-800 → zinc-950), rounded-xl
- Top-left: gold chip (amber gradient, rounded-md)
- Top-right: card network logo — auto-detect Visa (italic text), Mastercard (overlapping red + amber circles), Amex (bold text) from the card number input
- Center: card number in monospace, tracking-wider, white/90
- Bottom-left: "Card Holder" label (white/40) + name (white/80, uppercase)
- Bottom-right: "Expires" label (white/40) + MM/YY (white/80, monospace)
- All fields show placeholder text ("0000 0000 0000 0000", "YOUR NAME", "MM/YY") when empty

**Card preview (back):**

- Same gradient background
- Black magnetic stripe near top
- CVV display area: right-aligned monospace text on a subtle white/20 background bar
- 3D flip animation: CSS perspective (1000px) + rotateY, 500ms transition
- Flip to back on CVV input focus, flip to front on blur

**Form fields:**

- Card Number — numeric input, auto-format every 4 digits with spaces, max 16 digits, monospace
- Cardholder Name — text input
- Expiry Date + CVV on the same row — expiry auto-inserts "/" after 2 digits (max 4 digits), CVV max 4 digits (Amex compatible)
- All non-digit characters filtered automatically on numeric fields

**Footer:**

- Divider line, then "Total: $49.00"
- Full-width "Pay $49.00" button with a lock icon
- "Your payment info is encrypted and secure." disclaimer text

Style: minimal, Geist font, matches light/dark mode. No address fields, no saved cards, no payment method tabs.
