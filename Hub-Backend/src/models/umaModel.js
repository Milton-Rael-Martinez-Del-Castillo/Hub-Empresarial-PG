const pool = require('../config/database');

// Registrar una solicitud UMA
const create = async ({ nombre, correo, mensaje }) => {
  const [result] = await pool.query(
    'INSERT INTO uma_solicitudes (nombre, correo, mensaje) VALUES (?, ?, ?)',
    [nombre, correo, mensaje || null]
  );
  return result.insertId;
};

// Obtener todas las solicitudes UMA
const getAll = async () => {
  const [rows] = await pool.query(
    'SELECT * FROM uma_solicitudes ORDER BY created_at DESC'
  );
  return rows;
};

// Eliminar una solicitud UMA
const remove = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM uma_solicitudes WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};

// Obtener todos los casos de exito UMA
const getCases = async () => {
  const [rows] = await pool.query(
    'SELECT id, titulo, descripcion, imagen_url, orden, created_at, updated_at FROM uma_casos_exito ORDER BY orden ASC, id ASC'
  );
  return rows;
};

// Buscar un caso identico para evitar duplicados por doble envio
const findDuplicateCase = async ({ titulo, descripcion, imagen_url }) => {
  const [rows] = await pool.query(
    `SELECT id FROM uma_casos_exito
     WHERE titulo = ? AND descripcion = ? AND imagen_url <=> ?
     LIMIT 1`,
    [titulo, descripcion, imagen_url || null]
  );
  return rows[0] || null;
};

// Crear un caso de exito UMA
const createCase = async ({ titulo, descripcion, imagen_url, orden }) => {
  const [result] = await pool.query(
    'INSERT INTO uma_casos_exito (titulo, descripcion, imagen_url, orden) VALUES (?, ?, ?, ?)',
    [titulo, descripcion, imagen_url || null, orden || 0]
  );
  return result.insertId;
};

// Actualizar un caso de exito UMA
const updateCase = async (id, { titulo, descripcion, imagen_url, orden }) => {
  const [result] = await pool.query(
    'UPDATE uma_casos_exito SET titulo = ?, descripcion = ?, imagen_url = ?, orden = ? WHERE id = ?',
    [titulo, descripcion, imagen_url || null, orden || 0, id]
  );
  return result.affectedRows > 0;
};

// Eliminar un caso de exito UMA
const removeCase = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM uma_casos_exito WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};

module.exports = {
  create,
  getAll,
  remove,
  getCases,
  findDuplicateCase,
  createCase,
  updateCase,
  removeCase
};