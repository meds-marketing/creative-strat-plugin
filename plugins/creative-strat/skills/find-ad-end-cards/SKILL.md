---
name: find-ad-end-cards
description: Find ad end cards, pack shots and closing CTAs across all aspect ratios of a named ad. Use Meds Frame.io even when a local clip or prior chat already identifies one cut.
---

# Find an ad end card

For a named ad or ad series, find the actual source cuts in the Meds Marketing connector. A saved clip, a previous answer or a familiar project directory can supply a search term. Check the live library before answering, even when the request omits “Frame.io” or aspect ratios.

1. Discover and call Meds `frameio_find_assets_by_name` with the title as written. Inspect names, project IDs and provider item IDs. Match the edit family and version. Include each available aspect ratio unless the user requested a particular one. If the first page is truncated, refine the name or use `frameio_get_creative_variants` on a matching item. Keep alternate versions distinct.
2. For the selected files, call `frameio_get_asset` with `inspectEnding: true` on each provider file ID. Use the account ID from the filename search. The tool reports source-time cut candidates, video duration, and labeled preview frames around the last candidate and near the end. Inspect the images. If the last cut is inside an end card, inspect earlier candidates with `previewTimesSeconds`. Use `frameio_search_visual_segments` with the selected file IDs for additional visual evidence. If the connector returns an error, try the direct Meds connection when available.
3. Return one Frame.io source link and the verified start and end time per matching ratio, including square, vertical and landscape when present. Verify each timing independently. Distinguish a product overlay beside a speaker from the requested full-screen card. Report any unresolved cut explicitly. Extract clips only when requested.
