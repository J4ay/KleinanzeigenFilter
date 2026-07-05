# Kleinanzeigen Filter

Kleinanzeigen Filter is a Chrome extension that adds extra filtering options to the Kleinanzeigen search filter menu.

## Features

- Adds an exact-match filter and an exclude filter to Kleinanzeigen
- Saves filter words in Chrome storage
- Filters listings directly on the page

## Setup

1. Open `chrome://extensions` in Chrome.
2. Turn on Developer mode.
3. Click Load unpacked.
4. Select this project folder.

## Usage

1. Open Kleinanzeigen.
2. Enter one or more words in the exact or exclude filter fields.
3. Click `>` to apply the filter, or `X` to clear it.

## Filter behavior

- Exact filters keep listings that match the entered words.
- Exclude filters hide listings that contain the entered words.
- Separate multiple words with commas.
- Use quoted terms for exact word matching.
- Filters only apply to listings titles, not descriptions or other content.