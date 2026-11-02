const umaModel = require('../models/umaModel');

// Publico: registrar una solicitud UMA
const submitSolicitud = async (req, res, next) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo) {
    return res.status(400).json({ message: 'El nombre y el correo son obligatorios' });
  }

  try {
    const id = await umaModel.create({ nombre, correo, mensaje });
    res.status(201).json({ success: true, message: 'Solicitud enviada correctamente', id });
  } catch (error) {
    next(error);
  }
};

// Admin: listar solicitudes UMA
const getSolicitudes = async (req, res, next) => {
  try {
    const data = await umaModel.getAll();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// Admin: eliminar una solicitud UMA
const deleteSolicitud = async (req, res, next) => {
  try {
    const deleted = await umaModel.remove(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Solicitud no encontrada' });
    }

    res.status(200).json({ success: true, message: 'Solicitud eliminada correctamente' });
  } catch (error) {
    next(error);
  }
};

// Publico: listar casos de exito UMA
const getCasos = async (req, res, next) => {
  try {
    const data = await umaModel.getCases();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// Admin: crear un caso de exito UMA
const createCaso = async (req, res, next) => {
  const { titulo, descripcion, imagen_url, orden } = req.body;

  if (!titulo || !descripcion) {
    return res.status(400).json({ message: 'El título y la descripción son obligatorios' });
  }

  try {
    const existente = await umaModel.findDuplicateCase({ titulo, descripcion, imagen_url });

    if (existente) {
      return res.status(200).json({
        success: true,
        message: 'El caso ya existía, no se creó un duplicado',
        id: existente.id,
        duplicate: true
      });
    }

    const id = await umaModel.createCase({ titulo, descripcion, imagen_url, orden });
    res.status(201).json({ success: true, message: 'Caso creado correctamente', id });
  } catch (error) {
    next(error);
  }
};

// Admin: actualizar un caso de exito UMA
const updateCaso = async (req, res, next) => {
  const { titulo, descripcion, imagen_url, orden } = req.body;

  if (!titulo || !descripcion) {
    return res.status(400).json({ message: 'El título y la descripción son obligatorios' });
  }

  try {
    const updated = await umaModel.updateCase(req.params.id, { titulo, descripcion, imagen_url, orden });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Caso no encontrado' });
    }

    res.status(200).json({ success: true, message: 'Caso actualizado correctamente' });
  } catch (error) {
    next(error);
  }
};

// Admin: eliminar un caso de exito UMA
const deleteCaso = async (req, res, next) => {
  try {
    const deleted = await umaModel.removeCase(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Caso no encontrado' });
    }

    res.status(200).json({ success: true, message: 'Caso eliminado correctamente' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitSolicitud,
  getSolicitudes,
  deleteSolicitud,
  getCasos,
  createCaso,
  updateCaso,
  deleteCaso
};