# Hidden Davao

**A little guide to Davao's coffee scene.**

Hidden Davao is a responsive, student-made coffee shop directory for discovering cafés around Davao City.

## Features

- Café directory rendered from a JavaScript data array
- Live search by café name, area, address, and description
- Category filters
- Sorting by featured order, name, or neighborhood
- Café detail dialog with address and Google Maps search link
- Favorites saved in browser `localStorage`
- Responsive mobile navigation and layouts
- Keyboard shortcut `/` to focus the search field
- Accessible labels, focus styles, skip link, and reduced-motion support

## Project structure

```text
Hidden-Davao/
├── index.html
├── styles.css
├── data.js
├── script.js
├── README.md
└── assets/
    └── images/
```

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Edit café entries in `data.js`.
5. Edit the visual design in `styles.css`.
6. Edit interactions in `script.js`.

No build step or package installation is required.

## Before publishing

- Verify each café's current branch address and operating details.
- Contact cafés or use properly licensed photographs. The initial remote images are illustrative stock photos and are not guaranteed to show the actual cafés.
- Replace the sample email `hiddendavao@example.com` with a real project contact or remove the suggestion link.
- Review all copy and add your own research and observations so the final project reflects your work.
- Test search, filters, favorites, detail dialogs, navigation, and mobile layout.

## GitHub Pages deployment

1. Create a GitHub repository named `hidden-davao` (or another available name).
2. Upload the project files and folders while keeping the same structure.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish. The deployment URL will appear in the Pages section.
7. Open the published URL and test the website again.

If the page does not appear, confirm that `index.html` is in the repository root and that all filenames and paths match exactly.

## Data and image note

This is a curated starter directory, not a live business database. Business information can change. Café descriptions are short editorial summaries; verify details with each business before relying on them. Stock images are used as visual placeholders and should be replaced with photos you have permission to use.

## Credits

Built as a student web development project using HTML, CSS, and vanilla JavaScript.
