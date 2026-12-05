# Expense Tracker Backend API

RESTful API for expense tracking application built with Express.js and MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
copy .env.example .env
```

Edit `.env` with your MongoDB URI.

3. Start server:
```bash
npm start
```

## API Endpoints

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

### Quick Reference

**Notes:**
- `GET /api/notes` - List all notes
- `POST /api/notes` - Create note
- `GET /api/notes/:id` - Get single note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `GET /api/notes/:id/download` - Download CSV

**Expenses:**
- `GET /api/notes/:id/expenses` - List expenses
- `POST /api/notes/:id/expenses` - Create expense
- `GET /api/expenses/:id` - Get single expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/notes/:id/expenses/by-purpose` - Group by category

## Response Format

All endpoints return JSON in this format:

```json
{
  "success": true,
  "data": {},
  "count": 0,
  "error": "message"
}
```

## MongoDB Schema

### Note
- `name`: String (required, trimmed, max 200 chars)
- `createdAt`: Date (auto)
- `updatedAt`: Date (auto)

### Expense
- `noteId`: ObjectId (required, indexed)
- `date`: String (YYYY-MM-DD format)
- `purpose`: String (required, max 100 chars)
- `description`: String (required, max 500 chars)
- `amount`: Number (min 0)
- `createdAt`: Date (auto)
- `updatedAt`: Date (auto)

## Environment Variables

```env
MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker
PORT=3000
NODE_ENV=development
```
