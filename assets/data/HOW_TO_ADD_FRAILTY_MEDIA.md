# Adding demo videos and report images to the frailty project

Public project page: https://kashifresearch.com/project-healthcare-ai.html

The page reads `assets/data/frailty-gallery.json` automatically. No HTML edits are needed to publish additional approved items.

## Before publishing anything

- Only share footage after confirming permission/consent and relevant institutional or research ethics approval for public release. Healthcare recordings can be identifiable even with faces blurred.
- Remove or obscure faces and other identifying body features when needed, voices, badge names, clinic/patient IDs, names on equipment screens, readable monitor records, location details, and identifying metadata. Review the **entire video**, frame by frame where needed, for missed frames.
- Never upload unreviewed source videos, patient reports or private datasets to this public GitHub repository. The original collaboration slide deck includes recognizable people, so it was intentionally **not uploaded** to the public site.
- Label animations as illustrative and distinguish them from real camera recordings. Do not imply a test is clinically certified or validated without supporting evidence.

## Recommended media structure

Place final, approved files here:

```
assets/media/frailty/
  tug-illustration.mp4
  tug-cover.webp
  walking-speed-blurred.mp4
  setup-camera.webp
  report-preview-anonymized.webp
```

For each file, add an object in the `items` array of `assets/data/frailty-gallery.json`. Example:

```json
{
  "project": "NCAI–NUST × Juntendo University physical frailty assessment",
  "items": [
    {
      "category": "animation",
      "type": "video",
      "src": "assets/media/frailty/tug-illustration.mp4",
      "poster": "assets/media/frailty/tug-cover.webp",
      "title": "Timed Up-and-Go — tracking concept",
      "caption": "Illustrative animation of posture-based start and stop detection.",
      "public_release_approved": true
    },
    {
      "category": "report",
      "type": "image",
      "src": "assets/media/frailty/report-preview-anonymized.webp",
      "alt": "Anonymized example report showing the revised assessment process",
      "title": "Assessment report preview",
      "caption": "Sanitized report illustration; all participant identifiers removed.",
      "public_release_approved": true
    }
  ]
}
```

Allowed categories are `animation`, `field`, `setup`, `report`. Allowed types are `video` and `image`. Set `public_release_approved` to `true` **only after** the release check; items with missing approval will not be displayed. **Note:** this is a display filter, not a security boundary. Files placed in a public repo can be accessed directly even when omitted from the manifest.

## Practical video tips

Keep short clips, 10–40 seconds, and optimize them for web playback. Example after the original source has been safely anonymized and reviewed:

```bash
ffmpeg -i reviewed_approved_clip.mp4 -map_metadata -1 -an \
  -vf "scale=1280:-2:force_original_aspect_ratio=decrease" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart \
  assets/media/frailty/walking-speed-blurred.mp4
```

This example removes audio/metadata and reduces size. **It does not blur faces or provide anonymization by itself.** Proper anonymization must be performed and checked separately. Prefer a poster image for each video.

GitHub is not ideal for hosting a large collection of videos. For a large library, use a dedicated streaming or object-storage solution with appropriate sharing/consent decisions, then update the gallery code to support that trusted host before publishing remote URLs. Avoid committing large raw videos to Git history.

## Updates

After adding files and updating the JSON manifest, commit changes to `main`. GitHub Pages will rebuild. The gallery will display approved media by category; no changes to the project page are necessary.
