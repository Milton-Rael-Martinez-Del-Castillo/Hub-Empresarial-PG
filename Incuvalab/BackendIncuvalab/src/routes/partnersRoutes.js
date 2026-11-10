const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Registrar un proyecto (formulario público /crud-partner)
router.post('/proyectos', async (req, res) => {
  const {
    nombre_estudiante,
    semestre,
    carrera,
    contacto,
    codigo_pais,
    nombre_proyecto,
    descripcion_proyecto,
    tipo_proyecto,
    requerimiento,
  } = req.body;

  const contactoCompleto =
    codigo_pais && contacto ? `${codigo_pais} ${contacto}` : contacto;

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.execute(
      `INSERT INTO partners (nombre_estudiante, semestre, carrera, contacto, nombre_proyecto, descripcion_proyecto, tipo_proyecto, requerimiento)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre_estudiante,
        semestre,
        carrera,
        contactoCompleto,
        nombre_proyecto,
        descripcion_proyecto,
        tipo_proyecto,
        requerimiento,
      ]
    );
    res.status(200).json({ message: 'Proyecto registrado exitosamente' });
  } catch (err) {
    console.error('Error al guardar el proyecto:', err);
    res.status(500).json({ message: 'Error al guardar el proyecto' });
  } finally {
    if (connection) connection.release();
  }
});

// Listar todos los proyectos (panel admin)
router.get('/proyectos', async (req, res) => {
  let connection;
  try {
    connection = await pool.getConnection();
    const [rows] = await connection.query(
      `SELECT id, nombre_estudiante, semestre, carrera, contacto,
              nombre_proyecto, descripcion_proyecto, tipo_proyecto, requerimiento
       FROM partners
       ORDER BY id DESC`
    );
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error al obtener los proyectos:', err);
    res.status(500).json({ message: 'Error al obtener los proyectos' });
  } finally {
    if (connection) connection.release();
  }
});

// Eliminar un proyecto (panel admin)
router.delete('/proyectos/:id', async (req, res) => {
  let connection;
  try {
    connection = await pool.getConnection();
    const [result] = await connection.execute(
      'DELETE FROM partners WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }
    res.status(200).json({ success: true, message: 'Proyecto eliminado' });
  } catch (err) {
    console.error('Error al eliminar el proyecto:', err);
    res.status(500).json({ message: 'Error al eliminar el proyecto' });
  } finally {
    if (connection) connection.release();
  }
});

module.exports = router;
