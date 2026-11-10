const crypto = require("crypto");
const pool = require("../config/database");

const initializeTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS mooc_enrollments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      course_id INT NOT NULL,
      usuario_id INT NOT NULL,
      progreso INT NOT NULL DEFAULT 0,
      estado VARCHAR(20) NOT NULL DEFAULT 'inscrito',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      completed_at TIMESTAMP NULL DEFAULT NULL,
      UNIQUE KEY uq_enrollment (course_id, usuario_id),
      INDEX idx_enrollment_usuario (usuario_id)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS mooc_slide_progress (
      id INT AUTO_INCREMENT PRIMARY KEY,
      enrollment_id INT NOT NULL,
      slide_id INT NOT NULL,
      completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uq_slide_progress (enrollment_id, slide_id),
      INDEX idx_progress_enrollment (enrollment_id)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS mooc_certificates (
      id INT AUTO_INCREMENT PRIMARY KEY,
      enrollment_id INT NOT NULL,
      usuario_id INT NOT NULL,
      course_id INT NOT NULL,
      codigo VARCHAR(40) NOT NULL,
      issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uq_certificate_enrollment (enrollment_id),
      UNIQUE KEY uq_certificate_codigo (codigo)
    )
  `);

  console.log("Tablas de inscripciones inicializadas correctamente");
};

const getCourse = async (courseId) => {
  const [rows] = await pool.query(
    "SELECT id, title, has_certificate, course_url FROM mooc_catalog WHERE id = ?",
    [courseId]
  );
  return rows[0] || null;
};

const countSlides = async (courseId) => {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS total FROM mooc_course_slides WHERE course_id = ?",
    [courseId]
  );
  return rows[0].total;
};

const slideBelongsToCourse = async (slideId, courseId) => {
  const [rows] = await pool.query(
    "SELECT id FROM mooc_course_slides WHERE id = ? AND course_id = ?",
    [slideId, courseId]
  );
  return rows[0] || null;
};

const getEnrollment = async (courseId, usuarioId) => {
  const [rows] = await pool.query(
    "SELECT * FROM mooc_enrollments WHERE course_id = ? AND usuario_id = ?",
    [courseId, usuarioId]
  );
  return rows[0] || null;
};

const getEnrollmentById = async (id, usuarioId) => {
  const [rows] = await pool.query(
    "SELECT * FROM mooc_enrollments WHERE id = ? AND usuario_id = ?",
    [id, usuarioId]
  );
  return rows[0] || null;
};

const createEnrollment = async (courseId, usuarioId) => {
  await pool.query(
    `INSERT INTO mooc_enrollments (course_id, usuario_id)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)`,
    [courseId, usuarioId]
  );
  return getEnrollment(courseId, usuarioId);
};

const listEnrollments = async (usuarioId) => {
  const [rows] = await pool.query(
    `
    SELECT
      e.*,
      c.title,
      c.image_url,
      c.provider,
      c.category,
      cert.codigo AS certificado_codigo
    FROM mooc_enrollments e
    JOIN mooc_catalog c ON c.id = e.course_id
    LEFT JOIN mooc_certificates cert ON cert.enrollment_id = e.id
    WHERE e.usuario_id = ?
    ORDER BY e.id DESC
    `,
    [usuarioId]
  );
  return rows;
};

const getCompletedSlideIds = async (enrollmentId) => {
  const [rows] = await pool.query(
    "SELECT slide_id FROM mooc_slide_progress WHERE enrollment_id = ?",
    [enrollmentId]
  );
  return rows.map((row) => row.slide_id);
};

const markSlideComplete = async (enrollmentId, slideId) => {
  await pool.query(
    `INSERT INTO mooc_slide_progress (enrollment_id, slide_id)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE slide_id = slide_id`,
    [enrollmentId, slideId]
  );
};

const countCompletedSlides = async (enrollmentId) => {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS total FROM mooc_slide_progress WHERE enrollment_id = ?",
    [enrollmentId]
  );
  return rows[0].total;
};

const updateProgress = async (enrollmentId, progreso, estado, completedAt) => {
  if (completedAt) {
    await pool.query(
      "UPDATE mooc_enrollments SET progreso = ?, estado = ?, completed_at = ? WHERE id = ?",
      [progreso, estado, completedAt, enrollmentId]
    );
    return;
  }

  await pool.query(
    "UPDATE mooc_enrollments SET progreso = ?, estado = ? WHERE id = ?",
    [progreso, estado, enrollmentId]
  );
};

const getCertificateByEnrollment = async (enrollmentId) => {
  const [rows] = await pool.query(
    "SELECT * FROM mooc_certificates WHERE enrollment_id = ?",
    [enrollmentId]
  );
  return rows[0] || null;
};

const generateCode = () =>
  crypto.randomUUID().replace(/-/g, "").slice(0, 16).toUpperCase();

const createCertificate = async (enrollmentId, usuarioId, courseId) => {
  const existing = await getCertificateByEnrollment(enrollmentId);
  if (existing) return existing;

  try {
    await pool.query(
      "INSERT INTO mooc_certificates (enrollment_id, usuario_id, course_id, codigo) VALUES (?, ?, ?, ?)",
      [enrollmentId, usuarioId, courseId, generateCode()]
    );
  } catch (error) {
    if (error.code !== "ER_DUP_ENTRY") throw error;
  }

  return getCertificateByEnrollment(enrollmentId);
};

const completeEnrollment = async (enrollmentId, courseId, usuarioId) => {
  await updateProgress(enrollmentId, 100, "completado", new Date());
  const certificate = await createCertificate(enrollmentId, usuarioId, courseId);
  return {
    enrollment: await getEnrollmentById(enrollmentId, usuarioId),
    certificate,
  };
};

const listCertificates = async (usuarioId) => {
  const [rows] = await pool.query(
    `
    SELECT cert.*, c.title, c.provider
    FROM mooc_certificates cert
    JOIN mooc_catalog c ON c.id = cert.course_id
    WHERE cert.usuario_id = ?
    ORDER BY cert.id DESC
    `,
    [usuarioId]
  );
  return rows;
};

const getCertificateByCodigo = async (codigo) => {
  const [rows] = await pool.query(
    `
    SELECT
      cert.*,
      c.title,
      c.provider,
      u.usuario AS usuario_email
    FROM mooc_certificates cert
    JOIN mooc_catalog c ON c.id = cert.course_id
    LEFT JOIN usuario u ON u.id = cert.usuario_id
    WHERE cert.codigo = ?
    `,
    [codigo]
  );
  return rows[0] || null;
};

module.exports = {
  initializeTables,
  getCourse,
  countSlides,
  slideBelongsToCourse,
  getEnrollment,
  getEnrollmentById,
  createEnrollment,
  listEnrollments,
  getCompletedSlideIds,
  markSlideComplete,
  countCompletedSlides,
  updateProgress,
  getCertificateByEnrollment,
  completeEnrollment,
  listCertificates,
  getCertificateByCodigo,
};
