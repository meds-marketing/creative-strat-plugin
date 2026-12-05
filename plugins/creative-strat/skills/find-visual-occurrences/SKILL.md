---
name: find-visual-occurrences
description: Find every time a product, prop, person, or other visual appears in ads or videos. Search Meds Frame.io, then inspect the complete scoped videos for timestamped occurrences.
---

Resolve the ad or file set from the user's request and available creative context. When the title is implicit, check recent project context for the active creative, verify the family with live filename search and state the scope. Include all matching sizes. Ask for scope if no creative can be identified.

Call frameio_search_visual_segments for the selected files. For an index miss or an every-occurrence request, use frameio_get_asset with inspectTimeline on each rendition. Start at zero, follow nextStartSeconds to null with the same interval, and view the JPEG sheets in row-major order using frameTimesSeconds. The last tile on a full page is repeated on the next. Check product in hand, graphics beside the speaker and closing shots throughout the source.

Inspect ambiguous tiles at higher resolution with previewTimesSeconds. Around entries, exits and cuts, inspect consecutive frames with inspectTimeline intervalSeconds 0. If a product flips to its reverse, track the same object while visible. Distinguish a product disappearing from a continuously visible object changing presentation. Use first visible frame through first absent frame as a half-open range. For claims about very brief appearances, inspect intervening frames. Report sampling resolution or remaining uncertainty. Return links for each verified source. Local copies can supplement inspection.
