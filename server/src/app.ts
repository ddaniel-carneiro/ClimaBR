import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/healthRoutes.js';
import climaRoutes from './routes/climaRoutes.js';
import cidadesRoutes from './routes/cidadesRoutes.js';
import { ErrorHandler } from './middleware/errorHandler.js';

const app = express();

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? undefined : '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1', healthRoutes);
app.use('/api/v1', climaRoutes);
app.use('/api/v1', cidadesRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// Error handler
app.use(ErrorHandler.handle.bind(ErrorHandler));

export default app;
