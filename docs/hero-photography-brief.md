# Home hero: product still life (photography brief)

The home hero (`src/components/sections/home-hero.tsx`) shows one photograph of the Priinteve product
family on a sunlit desk. Until it is shot, the slot holds a plain studio placeholder (ivory wall, oak
tabletop) at the final framing. To publish the real image, replace these files and keep the names:

| File | Size | Used at |
| --- | --- | --- |
| `public/images/priinteve-hero-still-life.webp` | 1800 × 1350 (4:3) | 768 px and wider |
| `public/images/priinteve-hero-still-life-mobile.webp` | 1200 × 1100 (12:11) | below 768 px |

Export as WebP, quality around 80, sRGB, under 350 KB each. Next.js serves the resized AVIF/WebP copies.

If the composition changes, update `ALT` in `home-hero.tsx` so it describes the photograph.

## Layout constraints

- **Desktop:** the left ~18% of the frame fades into the page, and so do the top ~10% and bottom ~14%.
  Keep the important objects in the right-hand 80% and the middle band of the frame. The image bleeds
  off the right edge of the viewport, so leave a little air on the right.
- **Mobile crop:** a tighter frame on the phone and the Nectcard. The laptop can be partly cropped. Objects
  must stay legible at 390 px wide.
- The wall colour should be close to the page colour `#F7F5ED` so the faded edges blend in.

## Scene

- Warm oak tabletop, warm ivory wall, deep-green plant soft in the background. No clutter.
- Camera: slightly raised three-quarter view (not top-down), 35–50 mm look, shallow depth of field.
- Light: warm morning sun from the upper left, soft directional shadows, warm white balance.

Objects, back to front:

1. **Laptop** (back, right): a believable Priinteve business dashboard showing orders, analytics,
   products and customers. Keep it quiet; it is not the focal point.
2. **Smartphone** (middle, centre): a Nectcard digital profile with photo, name, title, Call, WhatsApp
   and Website buttons.
3. **Nectcard NFC card** (foreground, in front of the phone): deep green `#063D2E`, matte with a fine
   texture, "Nectcard" wordmark and a small NFC symbol.
4. **Printed stack** (lower foreground): premium paper with real edges. The top sheet is a brochure lightly
   branded **Xerox Buddy**. Do not make it oversized.
5. **QR menu stand** (to one side): a small table stand for VentaDot. The QR code should look plausible
   but should not draw the eye.
6. *(Optional)* A ceramic coffee cup with a small Priinteve mark, only if it fits naturally.

Avoid: floating objects, glowing UI, purple or blue gradients, stock-photo props and readable fake text
on secondary objects.

## Generation prompt (if produced with an image model)

> Editorial product still life photograph, slightly raised three-quarter angle, 50mm, shallow depth of
> field. Warm oak desk against a warm ivory wall (#F7F5ED), soft morning sunlight from the upper left,
> natural soft shadows, warm white balance, a deep green plant softly out of focus in the background.
> At the back right, a laptop showing a calm, minimal business dashboard (orders, analytics, customers)
> in green and ivory. In the centre, a smartphone showing a minimal digital business card profile with a
> round photo, a name, a title and three green buttons. In the foreground, in front of the phone, a matte
> deep-green (#063D2E) NFC business card with the wordmark "Nectcard" and a small NFC icon. In the lower
> foreground, a small stack of premium printed brochures with real paper edges; the top one is subtly
> titled "Xerox Buddy". To the left, a small wooden table stand with a printed QR menu. Minimal,
> uncluttered, premium creative-studio photography, photorealistic. No people, no floating objects, no
> neon, no gradients.

Generate at 4:3 for desktop, then a separate 12:11 frame on the phone and card for mobile. Check every
rendered word ("Nectcard", "Xerox Buddy") letter by letter before publishing.
