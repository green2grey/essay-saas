# Design Tokens Export (Figma / Tokens Studio)

This repo includes a Tokens Studio compatible export:

- `docs/ui/tokens.tokensstudio.json`

## How Codex should use it
- Treat this file as the **source of truth** for UI tokens.
- Tailwind + CSS variables must map to the **semantic** tokens.
- Components must not hardcode hex colors.

## Import into Figma (Tokens Studio)
1. In Figma, open Tokens Studio plugin
2. Import JSON
3. Map styles if needed (colors/typography/radius)
