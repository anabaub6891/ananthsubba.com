# Ananth Subba — Personal Website (`www.ananthsubba.com`)

A calm, accessible static website sharing Ananth Subba's resume, work experience, uploaded audio message, and MND journey.

Every word, link, role, timeline entry, voice note, and video lives in a single easy-to-edit file: **`data/content.js`**.

## Editing Your Site

- **Text, bio, email & links:** Edit `data/content.js`.
- **Headshot photo:** Replace `assets/ananth-subba.jpg` (keep the same filename, or update `profile.heroImage`).
- **Audio message:** Replace `media/welcome-audio.mp3` (or add more MP3/M4A/WAV files into `media/` and list them under `voiceNotes`).
- **Videos:** Drop `.mp4` files into `media/` or paste YouTube/Vimeo links under `videos` in `data/content.js`.
- **Downloadable PDF resume (optional):** Add a PDF to `media/` and set `profile.resumePdfUrl` in `data/content.js`. When left blank, **Print / Save PDF** formats the **Experience** tab cleanly for printing.

## Accessibility Features

Click **Reading Options** in the top bar to adjust:
- **Text size:** Normal, Large, or Larger
- **Contrast:** Warm editorial or crisp High Contrast
- **Motion:** Standard or Calm (reduced motion)
- **Click & eye-gaze targets:** Standard or Large (58px minimum height for Tobii Dynavox eye-gaze / switch comfort)

## Custom Domain Setup (`www.ananthsubba.com`)

This repository includes a `CNAME` file configured for **`www.ananthsubba.com`** and `.nojekyll` for fast static serving on GitHub Pages.

At your domain registrar (DNS settings for `ananthsubba.com`), add these records:

| Type | Host / Name | Value |
| --- | --- | --- |
| `CNAME` | `www` | `anabaub6891.github.io` |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

*(Adding the four `A` records lets visitors who type `ananthsubba.com` without `www` automatically redirect to `https://www.ananthsubba.com/`.)*

Once DNS propagates, enable **Enforce HTTPS** in GitHub under **Settings → Pages**.
