# Thanay Reddy K - Portfolio

A multi-page portfolio built with plain HTML, CSS and JavaScript. The header, footer and floating actions are shared HTML fragments loaded with `fetch()`.

## Run locally

`fetch()` does not reliably load local fragments from a `file://` URL. Run this folder through a local development server.

- VS Code: install/use Live Server and open `index.html`.
- Or run `npx serve .` from this folder if Node.js is installed.

## Folder structure

- `index.html`, `about.html`, `experience.html`, `projects.html`, `contact.html`: page content
- `components/`: shared header, footer and floating actions
- `css/`: global styles, shared component styles and page styles
- `js/`: component loader, theme, navigation and contact form

## Personalize before publishing

1. Put your resume PDF at `assets/ThanayReddy_Resume.pdf`, or update the link in `index.html`.
2. Add your own profile photo and technology icons if you want them.
3. Verify every experience statement, project description, date and skill.
4. Replace the E-Voucher project description with the actual project details.
5. Add real project/GitHub URLs; do not publish placeholder links.
6. The contact form currently opens the visitor's default email app. To submit messages directly on the website, connect a backend API or an email service and configure it securely.

## Important

All pages are currently at the project root, so the shared component paths are relative to that root. If you move pages into subfolders, update the paths in each page and in `js/components.js`.
