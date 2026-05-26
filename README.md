# AI Smart Expense Tracker

A beginner-friendly MERN CRUD project upgraded into an AI-powered expense tracker.

## Features

- Upload invoice or bill images
- Extract shop name, amount, date, and category with Groq AI
- Review and edit extracted values before saving
- Create, read, update, and delete expenses
- MongoDB collection name: `expense`
- Analytics dashboard with PieChart, BarChart, and LineChart
- AI-generated spending insights

## Folder Structure

```txt
backend/
  controllers/
    aiController.js
    expenseController.js
  middleware/
    uploadMiddleware.js
  models/
    expenseModel.js
  routes/
    aiRoutes.js
    expenseRoutes.js
  uploads/
  utils/
    aiService.js
    db.js
  .env.example
  package.json
  server.js

frontend/
  src/
    api/
      api.js
    components/
      Dashboard.jsx
      ExpenseForm.jsx
      ExpenseList.jsx
      Navbar.jsx
      UploadInvoice.jsx
    styles/
      index.css
    App.jsx
    main.jsx
  .env.example
  package.json
```

## API Routes

```txt
POST   /api/expenses
GET    /api/expenses
PUT    /api/expenses/:id
DELETE /api/expenses/:id
POST   /api/expenses/upload
GET    /api/ai/insights
```

## Environment Variables

Create `backend/.env`:

```env
MONGO_URI=YOUR_MONGODB_URI
GROQ_API_KEY=YOUR_GROQ_API_KEY
GROQ_TEXT_MODEL=llama-3.3-70b-versatile
GROQ_VISION_MODEL=meta-llama/llama-4-scout-17b-16e-instruct
PORT=5000
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit real secrets.

## Installation

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Open:

```txt
http://localhost:5173
```

## Main Flow

```txt
Upload Invoice
AI extracts bill details
Editable expense form is auto-filled
User reviews or modifies values
User clicks Create Expense
Expense is saved into MongoDB
```

The upload endpoint only extracts data and returns it to the frontend. It does not save the expense automatically.

## Render Deployment

This repo includes `render.yaml` for a single Render Web Service. The backend serves the built Vite frontend in production, and the frontend uses `/api` by default.

1. Push the project to GitHub.
2. In Render, create a new Blueprint or Web Service from the GitHub repository.
3. If using the Blueprint, Render reads `render.yaml` automatically.
4. If creating the Web Service manually, use these commands from the repository root.

Build command:

```bash
npm install --prefix backend && npm install --prefix frontend && npm run build --prefix frontend
```

Start command:

```bash
npm start --prefix backend
```

5. Add environment variables:

```env
MONGO_URI=YOUR_MONGODB_URI
GROQ_API_KEY=YOUR_GROQ_API_KEY
GROQ_TEXT_MODEL=llama-3.3-70b-versatile
GROQ_VISION_MODEL=meta-llama/llama-4-scout-17b-16e-instruct
```

Render provides `PORT` automatically for Web Services.

## Vercel Deployment

Vercel is optional now. Use this only if you want the frontend hosted separately.

1. Import the same GitHub repository into Vercel.
2. Set the frontend folder as the root directory.
3. Add environment variable:

```env
VITE_API_URL=https://YOUR_RENDER_BACKEND_URL/api
```

4. Deploy the frontend.

## Notes

- Image files are limited to 5 MB.
- Multer stores uploaded invoices in `backend/uploads`.
- The expense schema includes `title`, `amount`, `category`, `date`, `shopName`, `invoiceImage`, and `createdAt`.
- Groq text model used for insights: `llama-3.3-70b-versatile`.
- Groq vision model used for invoice image extraction: `meta-llama/llama-4-scout-17b-16e-instruct`.
