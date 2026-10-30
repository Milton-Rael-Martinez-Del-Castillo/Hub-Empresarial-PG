// backend/src/routes/eventos.routes.js
const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Crea la tabla de asistencias si no existe (registro de usuarios a eventos)
const ensureAsistenciaTable = async () => {
  try {
    const connection = await pool.getConnection();
    await connection.query(`
      CREATE TABLE IF NOT EXISTS evento_asistencia (
        id INT NOT NULL AUTO_INCREMENT,
        evento_id INT NOT NULL,
        usuario_id INT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uq_evento_usuario (evento_id, usuario_id),
        KEY idx_asistencia_usuario (usuario_id),
        CONSTRAINT fk_asistencia_evento FOREIGN KEY (evento_id) REFERENCES eventos(id) ON DELETE CASCADE,
        CONSTRAINT fk_asistencia_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    connection.release();
  } catch (err) {
    console.error('Error al verificar la tabla evento_asistencia:', err.message);
  }
};

ensureAsistenciaTable();

// GET todos los eventos
router.get('/eventos', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM eventos ORDER BY fecha_evento, hora');
    connection.release();
    res.json(rows);
  } catch (err) {
    console.error('Error al obtener eventos:', err);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los eventos',
      error: err.message,
    });
  }
});

// GET asistencias de todos los eventos (solo administradores)
router.get('/eventos/asistencias', authMiddleware, async (req, res) => {
  if (req.user?.rol !== 'Administrador') {
    return res.status(403).json({ message: 'Solo un administrador puede ver los registros' });
  }

  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(`
      SELECT
        a.id,
        a.evento_id,
        a.usuario_id,
        a.created_at,
        e.titulo AS evento_titulo,
        e.fecha_evento,
        e.hora,
        e.lugar,
        u.usuario AS email,
        u.rol,
        (SELECT emp.nombre FROM emprendedor emp WHERE emp.usuario_id = u.id LIMIT 1) AS nombre_emprendedor,
        (SELECT inst.nombre_institucion FROM institucion inst WHERE inst.usuario_id = u.id LIMIT 1) AS nombre_institucion
      FROM evento_asistencia a
      JOIN eventos e ON e.id = a.evento_id
      JOIN usuario u ON u.id = a.usuario_id
      ORDER BY a.created_at DESC, e.fecha_evento DESC
    `);
    connection.release();
    res.json(rows);
  } catch (err) {
    console.error('Error al obtener asistencias:', err);
    res.status(500).json({ message: 'Error al obtener los registros de eventos', error: err.message });
  }
});

// GET eventos a los que el usuario autenticado se registró
router.get('/eventos/mis-asistencias', authMiddleware, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(
      'SELECT evento_id FROM evento_asistencia WHERE usuario_id = ?',
      [req.user.id]
    );
    connection.release();
    res.json(rows.map((row) => row.evento_id));
  } catch (err) {
    console.error('Error al obtener las asistencias del usuario:', err);
    res.status(500).json({ message: 'Error al obtener tus asistencias', error: err.message });
  }
});

// Devuelve el evento con su fecha y la fecha actual en formato YYYY-MM-DD
const obtenerEventoConFecha = async (connection, id) => {
  const [rows] = await connection.query(
    `SELECT id, titulo,
            DATE_FORMAT(fecha_evento, '%Y-%m-%d') AS fecha,
            DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS hoy
     FROM eventos
     WHERE id = ?`,
    [id]
  );
  return rows[0] || null;
};

// POST registrar asistencia de un usuario autenticado a un evento
router.post('/eventos/:id/asistencia', authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await pool.getConnection();
    const evento = await obtenerEventoConFecha(connection, id);

    if (!evento) {
      connection.release();
      return res.status(404).json({ message: 'Evento no encontrado' });
    }

    if (!evento.fecha || evento.fecha < evento.hoy) {
      connection.release();
      return res.status(400).json({ message: 'No puedes registrarte a un evento que ya pasó' });
    }

    const [result] = await connection.execute(
      'INSERT IGNORE INTO evento_asistencia (evento_id, usuario_id) VALUES (?, ?)',
      [id, req.user.id]
    );
    connection.release();

    res.status(result.affectedRows > 0 ? 201 : 200).json({
      success: true,
      yaRegistrado: result.affectedRows === 0,
      message: result.affectedRows > 0
        ? 'Asistencia registrada correctamente'
        : 'Ya estabas registrado en este evento'
    });
  } catch (err) {
    console.error('Error al registrar asistencia:', err);
    res.status(500).json({ message: 'Error al registrar la asistencia', error: err.message });
  }
});

// DELETE cancelar la asistencia de un usuario autenticado a un evento
router.delete('/eventos/:id/asistencia', authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await pool.getConnection();
    const evento = await obtenerEventoConFecha(connection, id);

    if (!evento) {
      connection.release();
      return res.status(404).json({ message: 'Evento no encontrado' });
    }

    if (!evento.fecha || evento.fecha < evento.hoy) {
      connection.release();
      return res.status(400).json({ message: 'No puedes modificar tu asistencia a un evento que ya pasó' });
    }

    const [result] = await connection.execute(
      'DELETE FROM evento_asistencia WHERE evento_id = ? AND usuario_id = ?',
      [id, req.user.id]
    );
    connection.release();

    res.json({
      success: true,
      cancelado: result.affectedRows > 0,
      message: result.affectedRows > 0
        ? 'Asistencia cancelada correctamente'
        : 'No estabas registrado en este evento'
    });
  } catch (err) {
    console.error('Error al cancelar asistencia:', err);
    res.status(500).json({ message: 'Error al cancelar la asistencia', error: err.message });
  }
});

// POST crear evento
router.post('/eventos', async (req, res) => {
  const { titulo, descripcion, fecha_evento, hora, lugar, administrador_id } = req.body;

  if (!titulo || !fecha_evento || !lugar) {
    return res.status(400).json({
      message: 'Faltan campos requeridos: título, fecha_evento y lugar son obligatorios',
    });
  }

  try {
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO eventos (titulo, descripcion, fecha_evento, hora, lugar) VALUES (?, ?, ?, ?, ?)',
      [titulo, descripcion || null, fecha_evento, hora || null, lugar || null]
    );
    connection.release();

    res.status(201).json({
      success: true,
      id: result.insertId,
      ...req.body,
    });
  } catch (err) {
    console.error('Error al crear evento:', err);
    res.status(500).json({
      success: false,
      message: 'Error al crear el evento',
      error: err.message,
    });
  }
});

// PUT actualizar evento
router.put('/eventos/:id', async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, fecha_evento, hora, lugar } = req.body;

  try {
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      `UPDATE eventos 
       SET titulo = ?, descripcion = ?, fecha_evento = ?, hora = ?, lugar = ?
       WHERE id = ?`,
      [titulo, descripcion, fecha_evento, hora, lugar, id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }

    res.json({ message: 'Evento actualizado correctamente' });
  } catch (err) {
    console.error('Error al actualizar evento:', err);
    res.status(500).json({ message: 'Error al actualizar el evento' });
  }
});

// DELETE eliminar evento
router.delete('/eventos/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await pool.getConnection();
    const [result] = await connection.execute('DELETE FROM eventos WHERE id = ?', [id]);
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }

    res.json({ message: 'Evento eliminado correctamente' });
  } catch (err) {
    console.error('Error al eliminar evento:', err);
    res.status(500).json({ message: 'Error al eliminar el evento' });
  }
});

module.exports = router;
