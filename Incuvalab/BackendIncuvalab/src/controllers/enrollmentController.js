const enrollmentModel = require("../models/enrollmentModel");

const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const enroll = async (req, res, next) => {
  try {
    const courseId = parseId(req.params.id);
    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "El id del curso debe ser un número válido.",
      });
    }

    const course = await enrollmentModel.getCourse(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Curso no encontrado.",
      });
    }

    if (course.course_url) {
      return res.status(400).json({
        success: false,
        message: "Este curso es externo; accede a través de su enlace.",
      });
    }

    const enrollment = await enrollmentModel.createEnrollment(
      courseId,
      req.user.id
    );

    return res.status(201).json({ success: true, data: enrollment });
  } catch (error) {
    next(error);
  }
};

const getEnrollment = async (req, res, next) => {
  try {
    const courseId = parseId(req.params.id);
    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "El id del curso debe ser un número válido.",
      });
    }

    const enrollment = await enrollmentModel.getEnrollment(
      courseId,
      req.user.id
    );

    if (!enrollment) {
      return res.json({ success: true, data: null });
    }

    const [completedSlideIds, totalSlides, certificate] = await Promise.all([
      enrollmentModel.getCompletedSlideIds(enrollment.id),
      enrollmentModel.countSlides(enrollment.course_id),
      enrollmentModel.getCertificateByEnrollment(enrollment.id),
    ]);

    return res.json({
      success: true,
      data: {
        enrollment,
        completed_slide_ids: completedSlideIds,
        total_slides: totalSlides,
        certificate,
      },
    });
  } catch (error) {
    next(error);
  }
};

const myEnrollments = async (req, res, next) => {
  try {
    const enrollments = await enrollmentModel.listEnrollments(req.user.id);
    return res.json({ success: true, data: enrollments });
  } catch (error) {
    next(error);
  }
};

const completeSlide = async (req, res, next) => {
  try {
    const enrollmentId = parseId(req.params.id);
    const slideId = parseId(req.params.slideId);

    if (!enrollmentId || !slideId) {
      return res.status(400).json({
        success: false,
        message: "Los ids de inscripción y lección deben ser válidos.",
      });
    }

    const enrollment = await enrollmentModel.getEnrollmentById(
      enrollmentId,
      req.user.id
    );
    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Inscripción no encontrada.",
      });
    }

    const slide = await enrollmentModel.slideBelongsToCourse(
      slideId,
      enrollment.course_id
    );
    if (!slide) {
      return res.status(400).json({
        success: false,
        message: "La lección no pertenece a este curso.",
      });
    }

    await enrollmentModel.markSlideComplete(enrollmentId, slideId);

    const [totalSlides, completedCount] = await Promise.all([
      enrollmentModel.countSlides(enrollment.course_id),
      enrollmentModel.countCompletedSlides(enrollmentId),
    ]);

    const progreso =
      totalSlides > 0
        ? Math.min(100, Math.round((completedCount / totalSlides) * 100))
        : 0;

    let certificate = null;
    if (progreso >= 100) {
      const result = await enrollmentModel.completeEnrollment(
        enrollmentId,
        enrollment.course_id,
        enrollment.usuario_id
      );
      certificate = result.certificate;
    } else {
      await enrollmentModel.updateProgress(
        enrollmentId,
        progreso,
        "en_progreso",
        null
      );
    }

    const updated = await enrollmentModel.getEnrollmentById(
      enrollmentId,
      req.user.id
    );
    const completedSlideIds = await enrollmentModel.getCompletedSlideIds(
      enrollmentId
    );

    return res.json({
      success: true,
      data: {
        enrollment: updated,
        completed_slide_ids: completedSlideIds,
        total_slides: totalSlides,
        certificate,
      },
    });
  } catch (error) {
    next(error);
  }
};

const completeCourse = async (req, res, next) => {
  try {
    const enrollmentId = parseId(req.params.id);
    if (!enrollmentId) {
      return res.status(400).json({
        success: false,
        message: "El id de la inscripción debe ser un número válido.",
      });
    }

    const enrollment = await enrollmentModel.getEnrollmentById(
      enrollmentId,
      req.user.id
    );
    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Inscripción no encontrada.",
      });
    }

    const result = await enrollmentModel.completeEnrollment(
      enrollmentId,
      enrollment.course_id,
      enrollment.usuario_id
    );

    return res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const myCertificates = async (req, res, next) => {
  try {
    const certificates = await enrollmentModel.listCertificates(req.user.id);
    return res.json({ success: true, data: certificates });
  } catch (error) {
    next(error);
  }
};

const getCertificate = async (req, res, next) => {
  try {
    const certificate = await enrollmentModel.getCertificateByCodigo(
      req.params.codigo
    );

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: "Certificado no encontrado.",
      });
    }

    return res.json({ success: true, data: certificate });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  enroll,
  getEnrollment,
  myEnrollments,
  completeSlide,
  completeCourse,
  myCertificates,
  getCertificate,
};
