const mentoringModel = require("../models/mentoringModel");

const createSelection = async (req, res, next) => {
  try {
    const { mentorId, meInteresa } = req.body;

    const parsedMentorId = Number(mentorId);
    if (!Number.isInteger(parsedMentorId) || parsedMentorId <= 0) {
      return res.status(400).json({
        success: false,
        message: "mentorId es obligatorio y debe ser un número válido.",
      });
    }

    if (typeof meInteresa !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "meInteresa es obligatorio y debe ser booleano.",
      });
    }

    const id = await mentoringModel.createSelection({
      mentorId: parsedMentorId,
      meInteresa,
      usuarioId: req.user?.id ?? null,
    });

    return res.status(201).json({
      success: true,
      message: "Selección guardada correctamente.",
      data: { id },
    });
  } catch (error) {
    next(error);
  }
};

const listSelections = async (req, res, next) => {
  try {
    const selections = await mentoringModel.getSelections();
    return res.json(selections);
  } catch (error) {
    next(error);
  }
};

const removeSelection = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "El id debe ser un número válido.",
      });
    }

    const existing = await mentoringModel.getSelectionById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Selección no encontrada.",
      });
    }

    await mentoringModel.deleteSelection(id);

    return res.json({
      success: true,
      message: "Selección eliminada correctamente.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSelection,
  listSelections,
  removeSelection,
};
