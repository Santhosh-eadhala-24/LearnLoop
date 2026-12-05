# LearnLoop

Live demo: https://learn-loop-livid.vercel.app/progress

An online learning platform built with React. Browse courses, watch lessons, take quizzes and track progress. Frontend only, no backend.

## Features

- Course catalog with search, category and level filters, sorting and pagination
- Course page with syllabus accordion and instructor card
- Custom video player: play/pause, speed, seek, fullscreen, captions, resume position
- Timestamped notes that jump the video to that moment
- Transcript panel that highlights the current line
- Quiz engine: single choice, multi-select, drag-to-order, timer, instant feedback
- Quiz results breakdown with retakes
- Progress dashboard: completion rings, streak calendar, continue learning
- Printable certificate
- Responsive layout, loading and empty states

## Tech

React, Vite, React Router, plain CSS. Progress is saved in localStorage, so it persists across reloads.

## Run it

    npm install
    npm run dev

Open http://localhost:5173

## Adding your own videos

Real video hosting is out of scope, so every lesson uses one sample clip.

1. Put your video in `public/videos/` (for example `lesson1.mp4`).
2. In `src/data/courses.js`, set `video` for that lesson to `"/videos/lesson1.mp4"`.
3. Update the lesson's `transcript` array with `{ t: seconds, text: "..." }` lines. These drive the captions and the transcript panel.

Hosted videos work too: use the full URL as `video`.