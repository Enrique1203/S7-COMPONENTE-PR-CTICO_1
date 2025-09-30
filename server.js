const express = require('express');
const cors = require('cors');
require('dotenv').config();

const personasRoutes = require('./routes/personas');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/personas', personasRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API CRUD de Personas funcionando correctamente' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});