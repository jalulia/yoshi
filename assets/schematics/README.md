# GoWesty assembly references

Prepared 30 December 2026 for the Yoshi dossier, based on `jalulia/yoshi` commit `a3b36c6172cb91db9cf0a7d34a43816f8f5c6e86`, which contains Matt’s Physical Buildout update.

## Published selection

| Dossier reference | Drawing | Placement |
| --- | --- | --- |
| GW-06 | Pop-top lifting mechanism | Vehicle Identity |
| GW-07 | Pop-top tent and hardware | Vehicle Identity |
| GW-02 | Front seat and swivel | After the complete Physical Buildout |
| GW-01 | Front-door panel and fittings | After the complete Physical Buildout |
| GW-03 | Early sliding-door hinge, roller and bearings | Sound & Insulation |
| GW-04 | Sliding window | Sound & Insulation |
| GW-05 | Water tank and hook-up box | Source register |
| GW-08 | Skylight | Source register |

The source register links back to each plate and to its GoWesty page. Drawing enlargement stays within the dossier; source links open the original catalog context.

## Asset handling

The JPEG and PNG files are unmodified responses from GoWesty’s image CDN. No tracing, cropping, AI reconstruction, recoloring, sharpening or resampling was applied. The source drawing’s own numbers are retained. The original lift image partly clips number 23 at the right edge; this is recorded in the manifest rather than reconstructed.

Every displayed plate keeps its attribution and original source link. This dossier does not claim authorship of the source drawings or grant rights to them. `sources.json` preserves provenance, including the asset URL, native dimensions and SHA-256 of each saved file.

## Technical scope

The drawings are assembly references, not dimensioned fabrication patterns or verified records of Yoshi’s current installation. The 1980–84 tent’s stapled roof attachment is specifically supported by GoWesty’s early-tent fit note. Window seal selection depends on side and door generation. The water source links include alternative pump arrangements; the drawing does not confirm Yoshi’s installed pump.

Yoshi’s custom rear bench, EJ22 conversion and printed console continue to use their own project documentation. The existing cover/identity and drivetrain sections disagree about the original engine; the new reference register flags that inconsistency without guessing a correction.

The instrument-housing image is retained as a research reserve. It is not presented as Yoshi’s current cluster. A manual-shifter plate was considered but not included because 1983 crosses a linkage transition and the installed assembly needs identifying. No matching rear-bench, cabinet or curtain exploded plate was found in GoWesty’s Vanagon index.

## Layout rules

Use plain white behind the black drawings. Keep captions outside the artwork. Use the existing orange-red for rules and marks, with the darker #C8320A companion for small reference labels and viewer links; reserve amber for YoshiOS. A plate must have a descriptive caption, an applicability note, an enlargement link and a direct source link.

Reference blocks are siblings of editable chapters within `.page`, so server-saved section content cannot erase them. Do not move these blocks into a persisted `section.section` without an explicit migration strategy.
