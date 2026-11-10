const pool = require("../config/database");

const addColumnIfMissing = async (table, columnName, columnDefinition) => {
  const [existing] = await pool.query(
    `
    SELECT COLUMN_NAME
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = ?
      AND COLUMN_NAME = ?
    `,
    [table, columnName]
  );

  if (existing.length === 0) {
    await pool.query(
      `ALTER TABLE ${table} ADD COLUMN ${columnName} ${columnDefinition}`
    );
  }
};

const initializeTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS mentoring (
      id INT AUTO_INCREMENT PRIMARY KEY,
      mentor_id INT NOT NULL,
      usuario_id INT DEFAULT NULL,
      me_interesa BOOLEAN NOT NULL DEFAULT FALSE,
      no_me_interesa BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await addColumnIfMissing("mentoring", "usuario_id", "INT DEFAULT NULL");
  await addColumnIfMissing(
    "mentoring",
    "created_at",
    "TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
  );

  console.log("Tabla mentoring inicializada correctamente");
};

const createSelection = async ({ mentorId, meInteresa, usuarioId }) => {
  const [result] = await pool.query(
    `
    INSERT INTO mentoring (mentor_id, usuario_id, me_interesa, no_me_interesa)
    VALUES (?, ?, ?, ?)
    `,
    [mentorId, usuarioId ?? null, meInteresa ? 1 : 0, meInteresa ? 0 : 1]
  );

  return result.insertId;
};

const getSelections = async () => {
  const [rows] = await pool.query(`
    SELECT
      m.id,
      m.mentor_id,
      m.usuario_id,
      m.me_interesa,
      m.no_me_interesa,
      m.created_at,
      mentor.nombre AS mentor_nombre,
      usuario.usuario AS usuario_email
    FROM mentoring m
    LEFT JOIN mentor ON mentor.id = m.mentor_id
    LEFT JOIN usuario ON usuario.id = m.usuario_id
    ORDER BY m.id DESC
  `);

  return rows;
};

const getSelectionById = async (id) => {
  const [rows] = await pool.query(
    `SELECT id FROM mentoring WHERE id = ?`,
    [id]
  );

  return rows[0] || null;
};

const deleteSelection = async (id) => {
  const [result] = await pool.query(
    `DELETE FROM mentoring WHERE id = ?`,
    [id]
  );

  return result.affectedRows > 0;
};

module.exports = {
  initializeTables,
  createSelection,
  getSelections,
  getSelectionById,
  deleteSelection,
};
