# moviesda33.gram

Offline-ready, responsive Tamil movie information and redirect portal built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, **LocalStorage**, and **IndexedDB** (no Firebase or backend server required).

## Project Structure

```
MOVIESTA/
├── index.html          # Homepage (blue striped header, search, latest updates, year & useful categories)
├── redirect.html       # Redirect card page (Tamil & English sections with pink gradient buttons)
├── admin.html          # Admin Dashboard (CRUD, image uploads, categories, redirect button text editor)
├── css/
│   ├── style.css
│   ├── redirect.css
│   └── admin.css
├── js/
│   ├── database.js     # LocalStorage (metadata) + IndexedDB (uploaded images)
│   ├── app.js          # Homepage search, dynamic categories & modals
│   ├── redirect.js     # Query-string routing & dynamic redirect links
│   └── admin.js        # Admin CRUD, file upload preview & confirmation modals
├── assets/
│   └── logo.png        # MOVIESTA.MOBI brand emblem
├── images/             # Sample poster artwork
└── README.md
```

## How to Run Locally

1. Unzip `MOVIESTA.zip`.
2. Open `index.html` directly in any browser, **or** serve locally with:
   ```bash
   python3 -m http.server 8000
   ```
   and visit `http://localhost:8000/index.html`.
3. Open `admin.html` to add/edit/delete movies, upload posters and per-year category banners, edit destination URLs, and customize the Tamil and English redirect button text.

## Data Persistence

- **LocalStorage**: Movies, categories, redirect button text, and visitor requests.
- **IndexedDB (`MoviestaMediaDB`)**: Uploaded movie posters and year category banner images.
- Data stays saved across browser refreshes on the same origin.

## Legal Notice

This portal is intended strictly for movie discovery and informational redirects using administrator-configured lawful URLs. Do not host copyrighted movie files or unauthorized download links.
