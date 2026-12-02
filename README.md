# Saee Gore · Portfolio

Personal portfolio for Saee Gore, Software Developer & Educator. 

## Project structure

    app/
      layout.js              Header, navigation, theme script, footer
      page.js                Homepage: hero, photo strip, projects, teaching, contact
      globals.css            Colours, layout and component styles
      cookbooks/
        page.js              Cookbooks index (includes sample entries)
        jevlytics/           Jevlytics cookbook overview and chapter pages
        when-not-to-use-jev/
        page.js            Guide: when not to use Jev, with jev-1.13 failure modes
    components/
      ThemeToggle.js         Light and dark theme button
    lib/
      content.js             Name, bio, links, Jevlytics details, chapters
    public/
      gallery/               Photos used in the photo strip

## Run locally

    npm install
    npm run dev        # http://localhost:3000

## Build

    npm run build
    npm run start

## Where to edit

- `lib/content.js`: name, title, bio, email, GitHub link, Jevlytics details
  and cookbook chapters.
- `app/page.js`: the `photos` list (captions and alt text for the photo
  strip), plus the Projects, Teaching and Contact sections.
- `app/cookbooks/page.js`: the sample cookbook entries (`mockCookbooks`).
  Replace or remove them when real cookbooks exist.
- `app/layout.js`: navigation links and the footer.
- `public/gallery/`: the photos. Add a file here and list it in `app/page.js`.
- `app/globals.css`: colours (dark and light values at the top) and layout.
