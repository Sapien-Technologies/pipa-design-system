# Component boundary

Source: `package.json` exports CSS only; the tracked tree has no UI components.
Upstream names in comments do not promise component exports here.

## Motion values

none: no durations, easing, keyframes or animation implementations are shipped.
Fonts, shadows, radii and blur properties are visual primitives, not motion values.

## Overlays

none: no dialog, drawer, toast or menu is exported. Color/shadow tokens do not supply
enter/leave motion, inertness or focus management.

## Components

none: no Button, StatusChip, SentimentBadge or theme controller exists here.
Consumers own immediate state changes, enter/leave motion, focus restoration and
reduced-motion behavior in their own component standards. Components are new scope.
