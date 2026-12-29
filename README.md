# beautyparadisegroup.com

The website for **Beauty Paradise Group by Komal Lakhwani**, a bridal makeup studio and makeup academy in Vaishali Nagar, Ajmer, Rajasthan.

## 1. What this repository is

This repository holds the published website and nothing else: plain HTML, one stylesheet, one small script and the photographs. There is no build step, no framework, no package manager and no dependencies. Every file here is served exactly as it is committed.

## 2. Where it is served from

- Host: GitHub Pages, served straight from the `main` branch at the repository root.
- Custom domain: `beautyparadisegroup.com`, set in the repository's Pages settings and recorded in the `CNAME` file. The apex domain resolves to GitHub Pages, `www` points at `bluntbrain.github.io`.
- HTTPS: issued and renewed by GitHub for both `beautyparadisegroup.com` and `www.beautyparadisegroup.com`.
- Publishing: a commit to `main` triggers a Pages build, and the change is live in roughly ninety seconds. Check the live page after each change rather than assuming the commit was enough.

## 3. Two languages, one site

- Hindi is the site at the root: `/index.html`, `/bridal-makeup-ajmer.html`, `/makeup-course-ajmer.html`, `/portfolio.html`, `/about.html`, `/contact.html`, `/privacy.html`.
- English is the same pages under `/en/`.
- The switch between them is a visible link in the header, and the two versions are declared to search engines with `hreflang` tags in each page's `<head>`.
- There is no automatic redirect based on the browser's language. A visitor always lands on the page they asked for, and search engines are never redirected. Do not add one.

## 4. Files

```
index.html                     home, Hindi
bridal-makeup-ajmer.html       bridal makeup service page
makeup-course-ajmer.html       Beauty Paradise Academy course page
portfolio.html                 the photo portfolio
about.html  contact.html  privacy.html
en/                            the same seven pages in English
style.css                      the whole design, one file
site.js                        menu, language-independent behaviour, photo lightbox
img/                           photographs at full size (900px on the long edge)
img/400/  img/520/  img/600/   smaller versions used by the grids and the course poster
img/og-beauty-paradise-group-ajmer.jpg   the image shown when the site is shared
sitemap.xml  robots.txt  CNAME  404.html
```

## 5. Adding or replacing a photograph

1. Start from the original file. Do not upscale, and do not use a screenshot of a photo.
2. Export two WebP versions: 900px on the long edge for `img/`, and 400px for `img/400/`. Keep each file under about 150 KB.
3. Name it for what it shows and where it belongs, in the existing pattern: `bridal-makeup-ajmer-<description>.webp`, `party-makeup-ajmer-<description>.webp`, `mehndi-makeup-ajmer-<description>.webp`, `haldi-makeup-ajmer-<description>.webp`, `henna-hands-ajmer-<description>.webp`, `bridal-hairstyle-ajmer-<description>.webp`.
4. Add the tile to the right section in both `portfolio.html` and `en/portfolio.html`. Copy an existing `<figure>` block and change the image path, the `srcset`, the alt text and the caption.
5. Caption it in both languages from what the photograph actually shows. Bridal means a bride in lehenga, dupatta and bridal jewellery, wherever it was taken. Party covers gowns, sarees and non-bridal looks.
6. Alt text names the look and the city, for example "Bridal close-up, makeup by Beauty Paradise Group, Ajmer".
7. Set `width` and `height` on the `<img>` so the grid does not jump while loading, and keep `loading="lazy"` on everything below the first screen.
8. Check the photo for a watermark, a studio credit, or a child before it goes up. If it has any of those, it does not go up.
9. Commit, wait for the Pages build, then open the live page and look at the tile.

## 6. Content rules

These are the studio's decisions and they override anything that looks like an improvement.

- The business is **Beauty Paradise Group by Komal Lakhwani**. The academy is **Beauty Paradise Academy**. Never shorten or reword either name.
- No prices on the site except the course fee the studio currently advertises: 20,000 rupees per month, 10% off for the first ten students, next batch 1 January 2027. Bridal and party pricing is "ask on WhatsApp" and nothing else.
- No tattoo services, no awards, no years of experience beyond the ten years and 1,000+ looks the studio states itself. Do not invent reviews or star ratings.
- Only Komal's own photographs. Never another studio's work, never an image carrying another studio's watermark.
- No child appears anywhere on the site.
- No video, and no Instagram link-out thumbnails. Photos only.
- No analytics, no tracking scripts, no cookies beyond what the page needs.
- No opening hours until the studio confirms them.
- The enquiry path is WhatsApp to the studio's own number. Never route enquiries to anyone else.

## 7. Publishing a change

Any commit to `main` publishes. For a one-line text change, edit the HTML file directly, in both languages, and commit. For anything involving photos, follow section 5 and check the result on the live site at both a wide window and a phone width, because the grids and the bottom contact bar behave differently at each.

## 8. Search engines

Every page carries a self-referencing `canonical`, the three `hreflang` links for Hindi, English and the default, a description, and Open Graph tags for sharing. `sitemap.xml` lists all fourteen pages and is referenced from `robots.txt`. When a page is added or renamed, update the sitemap in the same commit.

## 9. Maintenance notes

- The course poster near the top of `makeup-course-ajmer.html` and `en/makeup-course-ajmer.html` is the studio's current advertisement and carries "Happy New Year 2027". Replace it when the January batch starts, in both languages, and keep the link to the course booking WhatsApp.
- The Google listing for the studio shows 4.6 stars from 30 reviews. If that changes, the rating line on the home page should be updated in both languages.
- The studio address is C-48, Shiv Vihar Colony, Vaishali Nagar, Ajmer, Rajasthan 305004, and the phone number is +91 80038 32653. It appears in the contact section, the footer, the structured data and the contact page, so a change has to be made in all of those places, in both languages.
