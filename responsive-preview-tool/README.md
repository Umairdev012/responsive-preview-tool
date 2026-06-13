# Responsive Preview Tool

A simple responsive preview tool for testing how pages look on desktop, tablet, and mobile widths.

## Project Structure

- `index.html`
- `assets/css/style.css`
- `assets/css/responsive.css`
- `assets/js/app.js`
- `assets/js/preview.js`
- `assets/js/screenshot.js`
- `libs/html2canvas.min.js`
- `proxy-server.js`
- `README.md`

## Usage

1. Open `index.html` in your browser.
2. Use the device buttons to switch between desktop, tablet, and mobile previews.
3. Enter a page URL and click `Load` to preview it inside the iframe.
4. Click `Capture Screenshot` to save a PNG of the preview area.
5. If a site does not display in the iframe, the app will automatically try proxy mode.

## Proxy Server

To preview sites that block embedding, run the local proxy server before using `Load via proxy`:

```bash
node proxy-server.js
```

Make sure Node.js is installed on your computer. Then open `index.html` in the browser and load the URL again.

## Notes

- The `libs/html2canvas.min.js` file currently includes a placeholder implementation.
- For a real screenshot experience, replace `libs/html2canvas.min.js` with the official html2canvas library.
- Loading cross-origin pages may restrict screenshot capture because of browser security policies.
