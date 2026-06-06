---
'@astrojs/react': patch
---

Fixes an issue where user-defined `<link rel="stylesheet">` elements in React components were incorrectly stripped from the rendered HTML output. The regex that strips React 19's auto-injected resource hints was too broad, matching `stylesheet` links in addition to the intended `preload`, `modulepreload`, `preconnect`, and `dns-prefetch` links.
