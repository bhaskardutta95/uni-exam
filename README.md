# uni-exam

Likely exam questions with model answers, as a small static web app.

**Site:** https://bhaskardutta95.github.io/uni-exam/

The markdown file in this folder is the source of truth. The page loads it in the browser, so edit the file and push to update the site. If you rename it, update `SOURCE` in `app.js`.

## Markdown conventions

- `## Section` becomes a section and a navigation link.
- `### Question (5 marks, most likely)` becomes a card. Each comma-separated item in the brackets becomes a label, and the list must include the marks.
- `#### Title` inside an answer becomes its own collapsible window in that card.
- Likelihood labels: `most likely`, `strong chance`, `in syllabus`. These drive the filter buttons; questions without one appear under "Others".
- A table with the headers `Question | Answer` becomes reveal cards.

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000.
