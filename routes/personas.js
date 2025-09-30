const express = require('express');
const router = express.Router();
const db = require('../database');

// Obtener todas las personas
router.get('/', (req, res) => {
  try {
    const personas = db.prepare('SELECT * FROM personas ORDER BY id DESC').all();
    res.json(personas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener una persona por ID
router.get('/:id', (req, res) => {
  try {
    const persona = db.prepare('SELECT * FROM personas WHERE id = ?').get(req.params.id);
    if (persona) {
      res.json(persona);
    } else {
      res.status(404).json({ error: 'Persona no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear nueva persona
router.post('/', (req, res) => {
  try {
    const { dni, nombres, apellidos, fecha_nacimiento, genero, ciudad } = req.body;
    
    // Validaciones
    if (!dni || !nombres || !apellidos || !fecha_nacimiento || !genero || !ciudad) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const stmt = db.prepare(`
      INSERT INTO personas (dni, nombres, apellidos, fecha_nacimiento, genero, ciudad)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(dni, nombres, apellidos, fecha_nacimiento, genero, ciudad);
    res.status(201).json({ id: result.lastInsertRowid, message: 'Persona creada exitosamente' });
  } catch (error) {
    if (error.message.includes('UNIQUE')) {
      res.status(400).json({ error: 'El DNI ya existe' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Actualizar persona
router.put('/:id', (req, res) => {
  try {
    const { dni, nombres, apellidos, fecha_nacimiento, genero, ciudad } = req.body;
    
    const stmt = db.prepare(`
      UPDATE personas 
      SET dni = ?, nombres = ?, apellidos = ?, fecha_nacimiento = ?, genero = ?, ciudad = ?
      WHERE id = ?
    `);
    
    const result = stmt.run(dni, nombres, apellidos, fecha_nacimiento, genero, ciudad, req.params.id);
    
    if (result.changes > 0) {
      res.json({ message: 'Persona actualizada exitosamente' });
    } else {
      res.status(404).json({ error: 'Persona no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar persona
router.delete('/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM personas WHERE id = ?');
    const result = stmt.run(req.params.id);
    
    if (result.changes > 0) {
      res.json({ message: 'Persona eliminada exitosamente' });
    } else {
      res.status(404).json({ error: 'Persona no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;