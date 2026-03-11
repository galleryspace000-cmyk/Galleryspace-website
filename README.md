# GallerySpace

A minimalist, high-performance Art Gallery content management system and user-facing exhibition platform. Built for modern web traffic, emphasizing fast image loading, secure payload sanitization, and responsive elegant design.

## 🏗 Architecture & Stack
The project follows a standard decoupled Monorepo structure, split between a React-based Single Page Application (SPA) and an Express/Node.js API wrapper bounding a PostgreSQL database.

### Frontend (`/`)
* **Framework:** React 18 + Vite
* **Routing:** React Router v6 (HashRouter)
* **Styling:** TailwindCSS (Minimalist monochrome palette `bg-white`, `text-[#1A1A1A]`)
* **Icons:** `lucide-react`
* **Performance:** Native lazy-loaded images (`loading="lazy"`) and asynchronous decoding

### Backend (`/server`)
* **Runtime:** Node.js + Express.js
* **Database / ORM:** SQLite (Dev) / PostgreSQL (Prod) via Prisma ORM
* **Storage:** Cloudinary API for image processing and CDN delivery
* **Security:** `helmet` for HTTP headers + custom deep-nested payload sanitization blocking XSS & SQLi patterns.

---

## 🚀 Setup & Local Development

### 1. Prerequisites
- Node.js (v18+)
- SQLite / PostgreSQL
- Cloudinary Account (for image hosting)

### 2. Environment Variables
Create a `.env` file in the `server/` directory:
```env
DATABASE_URL="file:./dev.db" # Or postgres:// string
PORT=5001
FRONTEND_URL="http://localhost:3000"

CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

Create a `.env` file in the root `/` (frontend) directory:
```env
VITE_API_BASE_URL="http://localhost:5001/api"
```

### 3. Installation
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install

# Initialize Prisma Database
npx prisma generate
npx prisma db push
```

### 4. Running the Project
The project uses `npm run dev` in both directories concurrently.
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
cd server
npm run dev
```

---

## 🚢 Production Deployment (Render + Netlify)

This project is pre-configured for deployment on **Render** (Backend API) and **Netlify** (Frontend UI).

### Render (Backend)
1. Connect the repository and select the `server/` folder as the Root Directory.
2. Build Command: `npm install && npx prisma generate && npm run build`
3. Start Command: `npm start` (Runs `node dist/index.js`)
4. **Environment Variables:** Provide all production keys (PostgreSQL URL, Cloudinary Keys, Frontend Netlify URL)

### Netlify (Frontend)
1. Connect the repository.
2. Build Command: `npm run build`
3. Publish Directory: `dist`
4. **Environment Variables:** Set `VITE_API_BASE_URL` to your live Render backend URL (e.g., `https://api.galleryspace.onrender.com/api`).

---

## 🔒 Security Posture
- **Input Sanitization:** All incoming JSON bodies and query parameters are intercepted by a global sanitizer flattening payloads and stripping generic `<script>` HTML tags alongside known SQLi string patterns.
- **CORS Mitigation:** The backend explicitly rejects requests unless the `origin` perfectly matches the `FRONTEND_URL` environment variable.

*Designed for Gallery Space - Hyderabad.*
