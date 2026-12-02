# Morquio Community website

Plain HTML, CSS and JavaScript. No build step, no account, no monthly fee.

## Preview on your computer
Unzip, then double-click `index.html`. 

## Put it online for free
Any of these host static sites at no cost. Drag the unzipped folder in:
- Netlify Drop: https://app.netlify.com/drop
- Cloudflare Pages
- GitHub Pages
You can connect your own domain on each of them.

## Replace the placeholders
Search the `.html` files for `[Add`, `Placeholder`, `Sample entry`, and `Board Member Name`.
- Event dates and registration: `events.html`, and the spotlight card in `index.html`
- EIN: footer (every page) and `about.html`
- Social links: footer (every page)
- Board photos: swap each `.photo-ph` block for `<img src="photos/name.jpg" alt="Name">`
- Doctors and papers: copy one `<article>` block and edit it. The search and filters pick it up on their own.
- Nemours video: replace the `.video-ph` block in `index.html` with the embed code from YouTube or Vimeo.

## Contact form
The form opens the visitor's email app with the message filled in. To receive messages without that step, create a free form at formspree.io or use Netlify Forms, then set the `<form>` tag's `action` to that URL and remove the submit handler near the bottom of `script.js`.
