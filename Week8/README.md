# Week 8 — React Functional Components using Hooks (CN5006)

Lab: Creating functional React components and managing state with Hooks.

## Files
- `Counter.jsx` — Task 1: ClickCounter component. Uses `useState` to track button clicks.
- `EmojeeCounter.jsx` — Task 2: EmojiCounter component. Receives a `pic` prop (Love / Like / Sad), uses `useState` for the image and the click count, and `useEffect` to change the image when the prop changes. Images: `Love.png`, `Like.png`, `Sad.png`.
- `WeatherMoodWidget.jsx` — Portfolio task: "My Mood Weather Widget" (see below).
- `main.jsx` — renders ClickCounter, the three EmojiCounters and the three WeatherMoodWidgets.

## How to run
```
npm create vite@latest myreact-Hookapp -- --template react
cd myreact-Hookapp
npm install
```
Copy the files above into `src/`, then:
```
npm run dev
```

Note: the three emoji image files Love.png, Like.png and Sad.png are used by
EmojeeCounter.jsx. They are not in this folder yet - Anil needs to add them
(from Moodle, or his own emoji images) into the same src folder.

## Portfolio task — My Mood Weather Widget

`WeatherMoodWidget` displays a weather condition (Sunny, Rainy or Cloudy) with a
matching emoji and background colour, plus a counter button that tracks how many
times the user clicks to express how the weather makes them feel.

**How it works:** the component receives the weather as a prop. `useState` holds
the current emoji, the background colour and the click count. `useEffect` watches
the weather prop and, whenever it changes, looks up the matching emoji/colour and
updates the state, so the widget re-renders with the correct picture. Clicking the
button calls `setCount`, which increases the count by 1 using the previous value.

## Screenshots still needed (Anil must capture these himself)
- The running app showing the Click Counter after some clicks.
- The three Emoji Counters (Love, Sad, Like) with their counts.
- All three Weather Mood Widgets (Sunny, Rainy, Cloudy) on one screen.

## Reflective paragraph (draft — read it and make it your own words before submitting)
While building this component I learned how React functional components manage
their own state with the useState hook, and how useEffect lets a component react
when a prop changes. In the WeatherMoodWidget, useState stored the emoji, the
background colour and the click count, while useEffect updated the emoji whenever
a different weather prop was passed in. One challenge I faced was making the image
change correctly for each widget; I solved this by keeping a small lookup object
that maps each weather name to its emoji and colour, and letting useEffect pick
from it. This task relates closely to the Emoji Counter task, because both use the
same pattern of props, useState and useEffect — only the data changed, from
emotions to weather. Repeating the pattern made the hooks much easier to understand.
