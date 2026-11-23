# Design System — Happy

## 1. Design Direction

**Primary Style:** Editorial Design

Create a modern, elegant, and welcoming personal company profile inspired by high-end editorial websites, digital magazines, and personal branding.

The design should communicate:
- Elegance
- Warmth
- Creativity
- Personality
- Professionalism

### Design Principles

- Strong visual hierarchy.
- Generous whitespace.
- Large and expressive typography.
- Beautiful photography and visual storytelling.
- Asymmetrical layouts where appropriate.
- Minimal decorative elements.
- Consistent spacing and alignment.
- Smooth and subtle interactions.

Avoid generic corporate and SaaS landing page designs.

---

## 2. Color Palette

Use a warm and feminine color palette consisting of blush pink, rose, cream, and dark mauve.

| Color | Hex | Usage |
|---|---|---|
| Blush Pink | `#F8E8E8` | Primary background |
| Rose | `#F4D6D9` | Secondary background |
| Dusty Pink | `#E8B8BE` | Accent and decorative elements |
| Cream | `#FFF8F0` | Main surface and background |
| Dark Mauve | `#55434A` | Primary text and headings |

### CSS Variables

```css
:root {
  --color-blush-pink: #F8E8E8;
  --color-rose: #F4D6D9;
  --color-dusty-pink: #E8B8BE;
  --color-cream: #FFF8F0;
  --color-dark-mauve: #55434A;

  --color-background: var(--color-cream);
  --color-surface: #FFFFFF;
  --color-text-primary: var(--color-dark-mauve);
  --color-text-secondary: #806B72;
  --color-accent: var(--color-dusty-pink);
}
```

### Color Usage Guidelines

- Use Cream as the default page background.
- Use Blush Pink for highlighted sections.
- Use Rose for secondary visual surfaces.
- Use Dusty Pink for buttons, decorative details, and accents.
- Use Dark Mauve for readable text and important headings.
- Maintain sufficient contrast between text and backgrounds.

Avoid excessive use of accent colors.

---

## 3. Typography

**Typography Style:** Creative and Formal

Combine expressive editorial typography with clean, professional body typography.

### Font Pairing

**Heading Font: Playfair Display**

Use for:
- Hero headlines.
- Section headings.
- Important statements.
- Editorial-style titles.

**Body Font: Lato**

Use for:
- Paragraphs.
- Navigation.
- Buttons.
- Labels.
- Descriptions.
- General interface text.

### Google Fonts Import

```css
@import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
```

### Typography Variables

```css
:root {
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Lato', sans-serif;
}
```

### Typography Guidelines

- Use large editorial headings to establish visual hierarchy.
- Prefer regular and medium font weights for elegant headings.
- Use bold weights sparingly.
- Keep paragraph text comfortable to read.
- Use appropriate line heights.
- Avoid excessive letter spacing.
- Maintain consistent typography throughout the website.

---

## 4. Sizing System

Follow a strict sizing convention to maintain consistency and scalability.

**Important rules:**
- All text sizing MUST use `em`.
- All container dimensions and spacing MUST use `rem`.
- Do not use `px` for text sizing.
- Do not use `px` for container dimensions or spacing.
- Avoid mixing sizing units unnecessarily.

### Root Font Size

```css
html {
  font-size: 100%;
}
```

### Typography Scale

All text sizes use `em`.

| Element | Size |
|---|---:|
| Hero Heading | `4em` |
| Page Heading | `3em` |
| Section Heading | `2.5em` |
| Subheading | `1.5em` |
| Body Text | `1em` |
| Small Text | `0.875em` |
| Caption | `0.75em` |
| Navigation | `0.9em` |
| Button Text | `0.9em` |

These values are desktop starting points. Adjust typography responsively.

### Container and Spacing Scale

All container dimensions, padding, margins, and gaps use `rem`.

| Element | Size |
|---|---:|
| Small Spacing | `0.5rem` |
| Medium Spacing | `1rem` |
| Large Spacing | `2rem` |
| Section Spacing | `5rem` |
| Container Padding | `2rem` |
| Card Padding | `1.5rem` |
| Border Radius | `0.75rem` |
| Large Border Radius | `1.5rem` |
| Maximum Content Width | `80rem` |

### CSS Example

```css
.hero-title {
  font-family: var(--font-heading);
  font-size: 4em;
  line-height: 1.15;
}

.hero-description {
  font-family: var(--font-body);
  font-size: 1em;
  line-height: 1.7;
}

.container {
  width: 100%;
  max-width: 80rem;
  margin: 0 auto;
  padding: 0 2rem;
}
```

---

## 5. Layout System

Use editorial-inspired layouts instead of repetitive centered content sections.

### Layout Guidelines

- Use CSS Grid and Flexbox.
- Prefer asymmetrical layouts for editorial sections.
- Use generous whitespace between sections.
- Combine text and photography creatively.
- Use full-width imagery when appropriate.
- Maintain consistent content alignment.

### Container Guidelines

```css
.container {
  width: 100%;
  max-width: 80rem;
  margin-inline: auto;
  padding-inline: 2rem;
}
```

### Grid Guidelines

- Use flexible grid layouts.
- Prefer 2-column editorial layouts for introductory sections.
- Use Bento Grid layouts for services and highlights.
- Use responsive image grids for galleries.

---

## 6. Components and Visual Elements

### Buttons
- Rounded corners.
- Dusty pink accent background.
- Dark mauve text.
- Smooth hover transitions.
- Clear visual hierarchy.

### Cards
- Cream or white surfaces.
- Subtle borders.
- Rounded corners.
- Minimal shadows.
- Generous internal spacing.

### Images
- Prioritize high-quality photography.
- Use editorial-style image compositions.
- Maintain consistent image ratios where appropriate.
- Use rounded corners selectively.
- Avoid excessive decorative frames.

### Navigation
- Minimal navigation.
- Elegant typography.
- Generous spacing between links.
- Subtle hover states.
- Responsive mobile navigation.

---

## 7. Motion and Interactions

Use subtle animations to make the experience feel alive without distracting visitors.

Recommended interactions:
- Smooth scrolling.
- Fade-in section transitions.
- Gentle image reveal animations.
- Subtle button hover effects.
- Navigation hover transitions.
- Gentle movement for decorative elements.

Animation guidelines:
- Keep transitions smooth and natural.
- Avoid excessive bouncing or aggressive movement.
- Respect `prefers-reduced-motion`.
- Prioritize performance.

---

## 8. Responsive Design

Support the following breakpoints using `rem`:

| Device | Breakpoint |
|---|---:|
| Mobile | `40rem` |
| Tablet | `48rem` |
| Laptop | `64rem` |
| Desktop | `80rem` |

### Responsive Guidelines

- Reduce heading sizes on mobile.
- Convert multi-column layouts into single-column layouts.
- Adjust container padding.
- Keep navigation accessible.
- Maintain readable paragraph widths.
- Prevent horizontal overflow.
- Ensure images scale appropriately.

---

## 9. Implementation Rules

When developing this website with Vue 3:

1. Use reusable Vue components.
2. Keep global design tokens in a central CSS file.
3. Use CSS variables for colors and typography.
4. Use `em` exclusively for text sizing.
5. Use `rem` for container dimensions, spacing, and component geometry.
6. Maintain consistent visual patterns.
7. Avoid unnecessary UI libraries.
8. Keep animations lightweight.
9. Optimize images for web performance.
10. Ensure responsive behavior across devices.

### Final Design Goal

The final website should look like a professionally designed editorial personal brand website.

It should feel elegant, warm, creative, and personal while maintaining a formal and professional presentation.

Every design decision should reinforce Happy's identity and create a welcoming experience for visitors.