const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Insertar un nuevo registro en revenue
router.post('/revenue', async (req, res) => {
  const { nombre, contacto, institucion, descripcion } = req.body;

  try {
    const connection = await pool.getConnection();
    await connection.execute(
      `INSERT INTO revenue (nombre, nro_contacto, nombre_proyecto_institucion, descripcion_apoyo)
       VALUES (?, ?, ?, ?)`,
      [nombre, contacto, institucion, descripcion]
    );
    connection.release();
    res.status(200).json({ message: 'Datos de contacto guardados exitosamente' });
  } catch (err) {
    console.error('❌ Error al insertar en revenue:', err.message);
    res.status(500).json({ message: 'Hubo un problema al guardar los datos en revenue.' });
  }
});

// Obtener todas las solicitudes de revenue (panel admin)
router.get('/revenue', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [results] = await connection.query(
      `SELECT id, nombre, nro_contacto, nombre_proyecto_institucion, descripcion_apoyo
       FROM revenue
       ORDER BY id DESC`
    );
    connection.release();
    res.json(results);
  } catch (err) {
    console.error('❌ Error al obtener revenue:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Eliminar una solicitud de revenue (panel admin)
router.delete('/revenue/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.execute(
      `DELETE FROM revenue WHERE id = ?`,
      [req.params.id]
    );
    connection.release();
    res.json({ success: true });
  } catch (err) {
    console.error('❌ Error al eliminar revenue:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
