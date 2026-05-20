# Shopify Connection Runbook

## Connect GitHub Branch to Preview Theme
1. Shopify Admin > Online Store > Themes
2. Add theme > Connect from GitHub
3. Select repository `tugo-theme`
4. Select branch `develop`
5. Confirm this theme remains unpublished for QA

## Promotion Flow
1. Merge `feature/*` -> `develop`
2. Validate mobile, performance, and UX on preview
3. Merge `develop` -> `main`
4. Publish controlled release
