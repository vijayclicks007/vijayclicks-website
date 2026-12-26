# VijayClicks — Cloudflare Pages starter

This is the first responsive portfolio draft for VijayClicks. It is a static website designed for Cloudflare Pages.

## What's included
- Premium, editorial-style home page
- Portfolio category filters
- Photography, films, about and contact sections
- Responsive mobile navigation
- Editable content files in `content/`
- Pages CMS configuration in `.pages.yml`

## Before publishing
1. Replace the temporary sample/stock photographs with your own selected work.
2. Confirm the business email, phone number, Instagram URL and location in `content/site.json`.
3. Review all website copy and service categories.
4. The contact form currently opens the visitor's email application; it does not store submissions. A hosted form endpoint can be added later.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder (not the folder wrapper).
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository. For this plain HTML site, leave the build command blank and set the build output directory to `.` (the repository root).
4. Deploy and test the `*.pages.dev` address.
5. In the Pages project, open Custom domains → Set up a custom domain and add `vijayclicksus.com`. Follow Cloudflare's DNS/nameserver instructions. Do not change existing DNS records until you have checked whether email or other services use them.

## Easy updates with Pages CMS
1. Sign in to https://app.pagescms.org with GitHub.
2. Connect the repository and install/authorize the Pages CMS GitHub App.
3. It reads `.pages.yml` from the repository.
4. Edit Website settings and Portfolio photographs. Upload replacement images to the media library and set the relevant image fields.
5. Saving commits the edits to GitHub; Cloudflare Pages automatically rebuilds the website.

The Pages CMS hosted free plan is separate from Cloudflare. Check its current plan details before relying on any optional paid features.

## Image notes
The image URLs currently in `content/site.json`, `content/portfolio.json` and `styles.css` are temporary visual samples from Unsplash. They are not VijayClicks client photographs and should be replaced before the public launch.
