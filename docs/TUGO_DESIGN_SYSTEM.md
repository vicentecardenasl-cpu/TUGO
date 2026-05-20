# TUGO Design System Foundation

## Objective
Create a safe, additive design foundation over Dawn for future modular PDP/landing implementation without breaking OS 2.0 compatibility.

## Tokens
- `--tugo-color-soft-white`
- `--tugo-color-beige`
- `--tugo-color-light-gray`
- `--tugo-color-soft-black`
- `--tugo-color-olive`

## Utility Layer
- Section spacing: `.tugo-section`, `.tugo-section-tight`
- Stack spacing: `.tugo-stack-xs|sm|md|lg`
- Layout: `.tugo-grid`, `.tugo-grid-2`
- Buttons: `.tugo-btn`, `.tugo-btn-primary`, `.tugo-btn-secondary`
- Cards/media: `.tugo-card`, `.tugo-media-rounded`
- Surfaces/text: `.tugo-bg-default`, `.tugo-bg-muted`, `.tugo-text-primary`, `.tugo-text-muted`

## Integration
- Included globally in `layout/theme.liquid` after `base.css`:
  - `tugo-tokens.css`
  - `tugo-utilities.css`

## Safety Rules
- Additive CSS only (no aggressive override of Dawn components).
- Keep checkout untouched.
- Keep live publishing manual and outside this branch.
