# Geist Theme for DSH

Geist Theme brings Vercel's Geist design system to DSH: a coherent
palette, typography, radii, layered shadows, and interaction states for
light and dark appearances.

## Install

Requires DSH `^0.3.0-rc.2`. No dependencies and no build step.

1. In **Plugins**, turn on **Custom plugin indexes** under
   **Experimental plugins**.
2. Open the **Discover** tab, choose **Add index source**, and enter
   `https://raw.githubusercontent.com/IdrisMalik/dsh-geist-theme/main/index.json`.
3. Select **Geist Theme** and confirm **Install**.

You can also add the plugin directly: **Plugins** > **Add plugin** with
`github:IdrisMalik/dsh-geist-theme`.

## Use

The theme applies immediately. Settings > **Geist Theme** presents the
design system — palette scales, type roles, and shape scales — and
holds the on/off switch. The choice is saved in the current browser.
Light, Dark, and System appearances are all supported, along with the
font size and font family configured in Settings.

## What's included

- **Color:** surfaces, ink, hairlines, and state colors drawn from the
  Geist scales. Blue is reserved for links, focus, and information.
- **Type:** Geist Sans and Geist Mono lead the text and code stacks,
  with system and CJK fallbacks. Headings, body text, and tables use
  Geist type roles and follow the configured font size.
- **Shape and depth:** radii of 4, 6, 8, 12, and 16px; layered,
  translucent shadows; solid menus; an 8px scrollbar rail.
- **Interaction:** visible focus rings, generous hit targets,
  `touch-action: manipulation`, and reduced-motion support that keeps
  progress indicators animating.
- **Icons:** a half-disc mark in Geist style — 16px grid, 1.5px
  stroke, `currentColor` — labels are retained alongside icons.

## Accessibility

Text color pairs meet WCAG AA (4.5:1) in both appearances. The focus
ring meets the 3:1 non-text criterion on every surface. The switch is
a native control named by its visible title and described by its
visible text.

## Compatibility and scope

The theme covers color, typography, radii, shadows, menus, scrollbars,
and motion through DSH's supported plugin APIs. DSH governs layout and
product icons. If a future DSH version renames theme tokens, appearance
falls back gracefully; rendering is unaffected.

Two behaviors to know: Geist Sans and Geist Mono are used when
installed locally (otherwise Inter or system fonts apply), and the
on/off choice is saved per browser.

## License

MIT. See [LICENSE](LICENSE). Geist is Vercel's design system.
