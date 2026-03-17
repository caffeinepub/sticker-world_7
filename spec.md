# Sticker World

## Current State
A sticker browsing site with 130+ stickers across 11 categories. Users can search, filter by category, and copy stickers. No monetization exists.

## Requested Changes (Diff)

### Add
- Top leaderboard ad banner (below header, above category tabs)
- Mid-content ad banner (between featured stickers and sticker grid)
- Footer ad banner (above the footer)
- Each banner is clearly labeled "Advertisement" and styled professionally
- Banners are clickable placeholders with a message guiding the owner to replace with real ad code or affiliate links

### Modify
- App layout to accommodate three ad banner slots

### Remove
- Nothing

## Implementation Plan
1. Create an AdBanner component with size variants (leaderboard, rectangle)
2. Insert top ad banner below header
3. Insert mid ad banner between featured section and sticker grid
4. Insert footer ad banner above the footer
