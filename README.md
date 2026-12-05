# ExpenseKeep v3 – Google-Keep style expense notes (Node + Express + MongoDB)

## Run
```
cd backend
npm install
npm start
```
Open **http://localhost:3000**  (the server serves the app; no separate frontend step)

If the home page says "Can't reach your data": check `backend/.env` (MONGODB_URI with your real password),
Atlas > Network Access (your IP), then restart `npm start`. Use `node test-mongodb.js` to test the connection.

## Features
- Notes grid / list view with 3D tilt cards, search (names + every entry field), pin, 6 colour themes, drag-to-arrange in Edit mode
- Sidebar: Notes, Archive, Bin (30-day restore, auto purge)
- Each note: Date, Type, Category, Purpose, Payment mode, Amount, Description, Notes
- Totals, income, balance, avg/day, top category, budget ring, category donut, daily bars
- Search / filter / sort inside a note, edit, duplicate, delete entries
- Download CSV (Excel) or PDF/Print; share via WhatsApp, Email, Copy or phone share sheet
- Shortcuts: `/` focus search, `Esc` close note
