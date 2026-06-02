import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🌤️ ClimaBR API Server rodando em http://localhost:${PORT}`);
  console.log(`📝 Documentação disponível em http://localhost:${PORT}/docs`);
});
