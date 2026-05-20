# TUGO Theme Infrastructure

## Branch Strategy
- `main`: stable production source
- `develop`: integration and preview sync
- `feature/*`: isolated feature/module work
- `hotfix/*`: urgent fixes

## Safety Rules
- Never push directly to `main`
- Use PR into `develop` first
- Preview theme must track `develop`, never live
- Tag releases before promotion

## Release Tag Format
- `release-YYYYMMDD-HHMM`
