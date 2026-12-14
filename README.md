# uni-exam

Likely exam questions with model answers, as a small static web app.

**Site:** https://bhaskardutta95.github.io/uni-exam/

The markdown file in this folder is the source of truth. The page loads it in the browser, so edit the file and push to update the site. If you rename it, update `SOURCE` in `app.js`.

## Markdown conventions

- `## Section` becomes a section and a navigation link.
- `### Question (5 marks)` becomes a card with a marks badge.
- `- **Question (5 marks):** answer` becomes a card, if every item in the list follows this form.
- A table with the headers `Question | Answer` becomes reveal cards.

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000.
