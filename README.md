# Plan comparison

An accessible, responsive page that compares three gym memberships across 15 features. A button highlights the features that differ.

Ironleaf Gym is a fictional gym. The plans, prices and values are made up.

## Built with

HTML, CSS and JavaScript. There are no frameworks, packages or environment variables. The Barlow fonts load from Google Fonts, and the page uses system fonts if they are unavailable.

## Run it locally

You need Git and a current version of Chrome, Firefox, Safari or Edge.

1. Clone this repository with the URL from the **Code** button on GitHub.
2. Open `index.html` in your browser.

There is nothing to install or build.

## Narrow screens

At 40rem (640px by default) and below, the page shows two plans at a time. Radio buttons choose the pair: Basic and Plus, Basic and Elite, or Plus and Elite.

I considered two other options:

- **Scrolling the table sideways:** this hides plans off screen, so people have to remember values while they scroll.
- **Turning each plan into a card:** this puts values for the same feature far apart, which makes them hard to compare.

Showing two plans keeps the values side by side and keeps a real table for screen readers. The trade-off is that a narrow screen cannot show all three plans at once.

## Highlighting differences

- The button marks every row where the visible plans have different values.
- On a narrow screen, only the two plans shown are compared.
- Each marked row gets a background color, an edge and the word "Differs", so it does not depend on color alone.
- All rows stay visible, so the comparison keeps its context.
- A status message gives the number of differences and is announced by screen readers.

## Keyboard use

| Key | Action |
| --- | --- |
| Tab / Shift + Tab | Move between the controls |
| Arrow keys | Change the pair of plans (narrow screens) |
| Space or Enter | Turn the highlight on or off |

The order of the controls in the HTML matches the order on screen. Every control shows a white outline when it has keyboard focus. In Safari, Tab may skip some controls unless keyboard navigation is turned on in the settings.

## Accessibility

- The table uses `caption`, `thead`, `th scope="col"` and `th scope="row"`, so each value is linked to its plan and feature.
- The highlight button uses `aria-pressed` to report whether it is on.
- "Yes" and "No" are written as words. The tick and cross beside them are decorative.

## Limits

- The plan data is written directly in the HTML and does not come from an API.
- The highlight and the plan picker need JavaScript.
- Narrow screens cannot show all three plans at once.
- There are no automated tests.