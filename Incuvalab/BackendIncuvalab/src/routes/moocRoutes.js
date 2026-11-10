const express = require('express');
const moocController = require('../controllers/moocController');
const enrollmentController = require('../controllers/enrollmentController');
const auth = require('../middleware/auth');
const authMentor = require('../middleware/authMentor');
const authMentorOrAdmin = require('../middleware/authMentorOrAdmin');

const router = express.Router();

// Rutas públicas
router.get('/categories', moocController.getCategories);
router.get('/courses/:id/slides', moocController.getSlidesByCourseId);
router.get('/courses/:id', moocController.getCourseById);
router.get('/subjects', moocController.getSubjects);
router.get('/schools', moocController.getSchools);
router.get('/all-courses', moocController.getAllCourses);
router.get('/courses/:category', moocController.getCoursesByCategory);

// Rutas protegidas (Mentor o Administrador)
router.post('/courses', authMentorOrAdmin, moocController.createCourse);
router.put('/courses/:id', authMentorOrAdmin, moocController.updateCourse);
router.delete('/courses/:id', authMentorOrAdmin, moocController.deleteCourse);
router.get('/my-courses', authMentor, moocController.getMyCourses);

// Inscripciones, progreso y certificados (usuario autenticado)
router.post('/courses/:id/enroll', auth, enrollmentController.enroll);
router.get('/courses/:id/enrollment', auth, enrollmentController.getEnrollment);
router.get('/my-enrollments', auth, enrollmentController.myEnrollments);
router.post(
  '/enrollments/:id/slides/:slideId/complete',
  auth,
  enrollmentController.completeSlide
);
router.post('/enrollments/:id/complete', auth, enrollmentController.completeCourse);
router.get('/my-certificates', auth, enrollmentController.myCertificates);
router.get('/certificates/:codigo', enrollmentController.getCertificate);

module.exports = router;