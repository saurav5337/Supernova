# Supernova FruitCorp Distribution — redesigned website

A complete responsive one-page website using native HTML, CSS and JavaScript. No Bootstrap, npm install, remote image URLs or CDN assets are required.

## Folder structure

```
supernova-website/
├── index.html
├── README.md
├── PHOTO_CREDITS.md
└── src/
    ├── css/style.css
    ├── js/main.js
    └── img/
        ├── supernova-logo.png
        ├── logo-mark.png
        ├── logo-wordmark.png
        ├── fruit-assortment.jpg
        ├── fruit-market.jpg
        ├── apples.jpg
        ├── kiwi.jpg
        ├── grapes.jpg
        ├── oranges.jpg
        ├── blueberries.jpg
        └── pears.jpg
```

The visual theme is based on the supplied PDF logo: orange, leaf green, cream, and black lettering. The logo is extracted from the original PDF, with the original symbol and wordmark used in the header and the complete logo displayed in the footer. The fruit photos are locally stored JPEG photographs, not generated illustrations.

## Run locally

1. Extract the ZIP.
2. Open the **supernova-website** folder in Visual Studio Code.
3. Install the **Live Server** extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The website will open in your browser. You can also double-click the file for a visual preview, but the online inquiry form needs an HTTP(S) page.

## Configure email delivery (important)

The **Send inquiry** button makes an HTTP POST to FormSubmit, with the recipient currently set to **xyz@gmail.com** as requested.

```html
<form action="https://formsubmit.co/xyz@gmail.com" method="POST">
```

1. If xyz@gmail.com is just an example, replace **all** instances of it in `index.html` and `src/js/main.js` with a mailbox you own or control.
2. Host the site (or use Live Server for development).
3. Submit a test inquiry once, using only test data.
4. Open the destination inbox and confirm the activation email from FormSubmit. Check spam if needed.
5. Submit a second test to confirm that the inquiry reaches the destination mailbox. FormSubmit may show a CAPTCHA and its own confirmation page.

The service sends the inquiry after activation; the visitor does not need to open an email application. No Gmail password or API key is included in the frontend. A direct email link is also available as an alternative.

The form uses a required name, valid email, and message; optional company, business type, and fruit fields; a honeypot; and the service's default spam protection. Individual fruit-card inquiry buttons preselect the fruit. The submitted information goes through the third-party FormSubmit service; review its privacy policy and disclose the actual data-handling process before publishing. Do not use the form for sensitive information.

Documentation: https://formsubmit.co/ and https://formsubmit.co/help

**Verification:** The destination form action and submitted fields are configured. Live email receipt has not been verified, since the requested mailbox needs owner activation. Do not publish with an address that you do not control.

## Publish or update on GitHub Pages

1. Open Git Bash inside the extracted folder that contains `index.html`.
2. If this is a new repository, run:

```bash
git init
git add .
git commit -m "Add Supernova fruit website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

For an existing repository, copy the updated files into your working repository, then run:

```bash
git add .
git commit -m "Update logo, theme, fruit photos and inquiry form"
git push
```

3. Enable GitHub Pages from repository settings and select the appropriate branch/folder, normally main and root. Or use an existing static hosting provider.
4. Check the published URL and complete email activation.

Keep `index.html` alongside the entire `src` folder. Moving only HTML to the repository will break images, styles and scripts.

## Before publishing

- Confirm the mailbox, actual imported-fruit catalog, company details, and business claims. The listed fruit categories are examples; photos do not establish origin, availability or inventory.
- Review the photo credits and licensing information in PHOTO_CREDITS.md. The photographs are representative stock photos rather than images of Supernova's own stock.
- Add your real business details, privacy notice and form data-handling disclosures.
- Test on your phone and desktop and confirm an actual inquiry arrives in your mailbox.
- Always use HTTPS for the production website.
