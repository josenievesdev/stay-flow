---
name: Casa Raíz
colors:
  surface: '#fff8f5'
  surface-dim: '#e1d8d4'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2ed'
  surface-container: '#f5ece7'
  surface-container-high: '#efe6e2'
  surface-container-highest: '#e9e1dc'
  on-surface: '#1e1b18'
  on-surface-variant: '#414844'
  inverse-surface: '#34302c'
  inverse-on-surface: '#f8efea'
  outline: '#727973'
  outline-variant: '#c1c8c2'
  surface-tint: '#436653'
  primary: '#113425'
  on-primary: '#ffffff'
  primary-container: '#294b3a'
  on-primary-container: '#95baa4'
  inverse-primary: '#a9cfb9'
  secondary: '#984628'
  on-secondary: '#ffffff'
  secondary-container: '#fd9571'
  on-secondary-container: '#752d10'
  tertiary: '#2f2e28'
  on-tertiary: '#ffffff'
  tertiary-container: '#45443e'
  on-tertiary-container: '#b4b1a9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c5ebd4'
  primary-fixed-dim: '#a9cfb9'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#2c4e3c'
  secondary-fixed: '#ffdbcf'
  secondary-fixed-dim: '#ffb59c'
  on-secondary-fixed: '#380c00'
  on-secondary-fixed-variant: '#793013'
  tertiary-fixed: '#e6e2d9'
  tertiary-fixed-dim: '#cac6be'
  on-tertiary-fixed: '#1c1c16'
  on-tertiary-fixed-variant: '#484740'
  background: '#fff8f5'
  on-background: '#1e1b18'
  surface-variant: '#e9e1dc'
typography:
  display-accent:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is built for a contemporary social hostel collection, moving away from traditional hospitality tropes to focus on community, vibrancy, and high-conversion digital experiences. The visual language is **Warm Modernism**—a blend of clean, functional layouts and organic, earthy textures that mirror a bustling social hub.

The aesthetic prioritizes high-impact photography of shared spaces, communal dining, and local exploration. It uses a structured grid to maintain professional credibility while employing a warm color palette to feel approachable and inviting. The goal is to evoke the feeling of a well-designed home that belongs to everyone, balancing the energy of a social club with the clarity of a modern booking platform.

## Colors
The palette is grounded in "Forest Green" (#294B3A), used primarily for navigation, primary actions, and structural grounding. "Terracotta" (#C16645) serves as the energetic accent color, reserved for high-priority conversion points like "Book Now" buttons, alerts, and active states to drive user action.

"Warm Ivory" (#F5F1E8) is the foundational surface color, replacing stark whites to provide a comfortable, accessible reading environment. Text and iconography utilize a deep charcoal neutral to ensure high legibility and AA/AAA accessibility standards against the ivory and terracotta backgrounds.

## Typography
The typographic hierarchy is dominated by **Manrope** (approx. 90%), providing a clean, technical, and highly legible foundation for booking flows, room details, and utility text. It reflects the "Contemporary" aspect of the brand philosophy.

**Noto Serif** is used sparingly (approx. 10%) as a stylistic accent for short, evocative headlines (e.g., "Our Roots" or "Meet the Locals"). This adds a layer of warmth and "Local" character without compromising the modern efficiency of the interface. Display serifs should never be used for long-form body text or interactive labels.

## Layout & Spacing
This design system utilizes a **12-column fluid grid** for desktop and a **4-column fluid grid** for mobile. The layout emphasizes high-density information display to facilitate quick comparisons between room types (Dorms vs. Privates).

Spacing is tight and systematic, using an 8pt rhythm to keep the UI feeling energetic and "social." Large sections are separated by significant vertical padding (stack-lg) to allow room photography to breathe, while functional elements like booking cards use tighter internal margins (stack-sm) to keep the conversion funnel compact and visible above the fold.

## Elevation & Depth
Depth is created through **Tonal Layering** rather than heavy shadows, keeping the UI modern and accessible. Surfaces use subtle variations of the neutral palette to indicate hierarchy:
- **Level 0 (Base):** Warm Ivory.
- **Level 1 (Cards/Containers):** Pure White or 5% Forest Green tint.
- **Level 2 (Interaction):** Terracotta for primary actions, creating a distinct "pop" against the earthy base.

Shadows, where used, are "Ambient Shadows"—extremely soft, low-opacity (#2D2926 at 8%), and diffused. This provides just enough lift for sticky booking bars or modal overlays without breaking the flat, contemporary aesthetic.

## Shapes
The shape language is **Rounded (0.5rem base)**, striking a balance between the precision of a professional booking tool and the friendliness of a social space. 

- **Buttons & Inputs:** Use the standard 0.5rem (8px) radius.
- **Image Containers:** Use `rounded-lg` (1rem) to soften photography and make the "Social" vibe feel more approachable.
- **Tag/Chips:** Use `rounded-xl` (1.5rem) or full pills to distinguish them from actionable buttons.

## Components
- **Buttons:** Primary buttons use a solid Terracotta background with White text for maximum conversion visibility. Secondary buttons use a Forest Green outline.
- **Booking Bar:** A persistent, sticky component at the bottom of mobile screens or top of desktop headers, utilizing a high-contrast background to ensure the "Check Availability" path is always accessible.
- **Cards (Room/Event):** Feature large image headers with a 0.5rem radius. Information is stacked below using Manrope. Dorm availability should be highlighted with a "Social Favorite" chip.
- **Chips:** Used for "Amenities" or "Vibe Tags" (e.g., "Free Breakfast," "Rooftop Bar"). These should be low-contrast (Ivory base with Green text) to avoid competing with primary CTA buttons.
- **Input Fields:** Minimalist with a bottom-border or subtle 1px outline in Forest Green; focus states transition the border to Terracotta.
- **Event List:** A specialized component for "What's Happening," using high-impact thumbnails and bold date labels to encourage guest participation in hostel activities.