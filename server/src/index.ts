import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

// Import Routers
import { securityHeaders, securityGuard } from './middleware/securityGuard';
import artistRoutes from './routes/artists';
import artworkRoutes from './routes/artworks';
import exhibitionRoutes from './routes/exhibitions';
import quoteRoutes from './routes/quotes';
import settingRoutes from './routes/settings';
import authRoutes from './routes/auth';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001; // Change to 5001 since 5000 is hanging locally

app.use(cors({
  origin: function (origin, callback) {
    // Dynamically allow any origin during this local test, mimicking `*` but valid for `credentials: true`
    callback(null, true);
  },
  credentials: true
}));
app.use(express.json());

// Security Guard removed from global pipeline to fix TypeError crashes in express.json()

// Serve static images from uploads directory (deprecated but kept for fallback/legacy)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api/artists', artistRoutes);
app.use('/api/artworks', artworkRoutes);
app.use('/api/exhibitions', exhibitionRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.listen(PORT as number, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
