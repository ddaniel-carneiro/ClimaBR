import dotenv from 'dotenv';
import app from './src/app.js';
import { setupStaticServing } from './static-serve.js';

dotenv.config();

// Export a function to start the server
export async function startServer(port) {
  try {
    if (process.env.NODE_ENV === 'production') {
      setupStaticServing(app);
    }
    app.listen(port, () => {
      console.log(`🌤️ ClimaBR API Server rodando em http://localhost:${port}`);
      console.log(`📝 Endpoints disponíveis em http://localhost:${port}/api/v1`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

// Start the server directly if this is the main module
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('Starting server...');
  startServer(process.env.PORT || 3001);
}
