# Todo API App

A beginner-friendly HTML, CSS and vanilla JavaScript project demonstrating REST API calls with `fetch()`.

## Features
- GET: loads 10 todos from JSONPlaceholder
- POST: submits a new todo to the demo API
- Dynamically renders todos in the DOM
- Checkbox toggles completion in the current browser session
- Responsive styling and basic loading/error messages

## Run
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code **Live Server**.
3. Ensure you have an internet connection so the JSONPlaceholder API can be reached.

## Important demo API note
JSONPlaceholder is a mock REST API. POST requests return a simulated created object but are not permanently stored. Refreshing reloads the seeded sample todos. Completion changes are local to the page session.

## Files
- `index.html` — page structure and form
- `style.css` — responsive styling
- `script.js` — GET/POST fetch logic, rendering, and event handlers
