# SCREEN/TIME — Avengers: Doomsday cinema planner

A responsive static website for planning an Avengers: Doomsday cinema visit in Johannesburg.

### Preview
<img width="1803" height="906" alt="image" src="https://github.com/user-attachments/assets/651c6cf8-4380-45b6-b98d-3f06f1a8e969" />
<br>

## Files
- `index.html` — page structure
- `styles.css` — layout, colours, responsive styling
- `script.js` — cinema data, date selector, interactive booking hand-off and footer year
- `favicon.svg` — browser tab icon
- `netlify.toml` — Netlify settings (no build step, publishes the root folder)
- `.gitignore` — keeps working files (screenshots, zips, editor settings) out of GitHub

## Put it on GitHub
1. Sign in at github.com and click **New repository**. Name it, for example, `doomsday-cinema`, and click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Drag in `index.html`, `styles.css`, `script.js`, `favicon.svg`, `netlify.toml`, `.gitignore` and `README.md`. Do not upload the `Claude outputs` folder.
4. Click **Commit changes**.

## Deploy with Netlify
1. Sign in at app.netlify.com and choose **Add new site → Import an existing project**.
2. Pick **GitHub**, allow access, and select the `doomsday-cinema` repository.
3. Leave the build command empty and the publish directory as `.` (Netlify reads these from `netlify.toml`).
4. Click **Deploy**. Every time you commit a change on GitHub, Netlify republishes the site automatically.
5. Optional: under **Site configuration → Change site name** pick a friendlier address, such as `doomsday-screentime.netlify.app`.

## Important booking note
This is a front-end planner, not a ticketing integration. It does not sell tickets or retrieve live seat inventory. It provides date selection from 18–27 December 2026 and links users to cinema booking portals. Confirm movie title, screening times, format, price and seat availability with the cinema before paying.

CineCentre has a dedicated Avengers: Doomsday movie listing linked in the site. Other cinema buttons currently open the provider's official website; if the provider publishes a direct Doomsday booking URL for a selected Johannesburg branch, update that cinema's `url` in `script.js`.

## Updating cinemas
Edit the `cinemas` array near the top of `script.js`. Each entry has:
- `name`
- `area`
- `address`
- `provider`
- `url`
- `type`

## Release date
The website is preloaded from 18 December 2026, as requested. South African cinema listings may have earlier release sessions at selected venues; always verify the date shown by the cinema.

## Copyright
© 2026 Catherine Maponya. All rights reserved. Designed and built by Catherine Maponya.

SCREEN/TIME is an unofficial fan planner. Avengers: Doomsday and related names belong to their respective owners.
