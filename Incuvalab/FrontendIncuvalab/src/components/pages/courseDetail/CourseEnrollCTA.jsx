import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { enrollInCourse, fetchCourseEnrollment } from "../../../services/api";

const CourseEnrollCTA = ({ course }) => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!course || !token) return;

    fetchCourseEnrollment(course.id, token)
      .then((data) => setEnrollment(data?.enrollment || null))
      .catch(() => setEnrollment(null));
  }, [course]);

  if (!course) return null;

  const isExternal = Boolean(course.course_url);

  const handleClick = async () => {
    if (isExternal) {
      const token = localStorage.getItem("token");
      if (token && !enrollment) {
        try {
          const created = await enrollInCourse(course.id, token);
          setEnrollment(created);
        } catch {
          // Si falla la inscripción, igual permitimos abrir el curso externo.
        }
      }
      window.open(course.course_url, "_blank", "noopener,noreferrer");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (enrollment) {
      navigate(`/curso/${course.id}/contenido`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const created = await enrollInCourse(course.id, token);
      setEnrollment(created);
      navigate(`/curso/${course.id}/contenido`);
    } catch {
      setError("No se pudo completar la inscripción. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const isCompleted = enrollment?.estado === "completado";
  const buttonLabel = isExternal
    ? "Ir al curso"
    : loading
    ? "Inscribiendo..."
    : isCompleted
    ? "Curso completado"
    : enrollment
    ? "Continuar curso"
    : "Inscríbete Ahora";

  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 py-3 px-4 
        transform transition-transform duration-300 ease-in-out z-40
        ${visible ? "translate-y-0" : "translate-y-full"}
      `}
      aria-hidden={!visible}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between">
        <div className="mb-3 sm:mb-0 w-full sm:w-auto">
          <h3 className="text-lg font-semibold text-gray-900 truncate max-w-xs sm:max-w-md">
            {course.title}
          </h3>
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">{course.provider}</span>
            <span className="text-lg font-bold text-[#8B0D37]">
              {course.price ? `$${course.price}` : "Gratis"}
            </span>
          </div>
          {enrollment && (
            <div className="mt-1 w-full sm:w-64">
              <div className="h-2 bg-gray-200 rounded">
                <div
                  className="h-2 bg-[#8B0D37] rounded"
                  style={{ width: `${enrollment.progreso || 0}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">
                Progreso: {enrollment.progreso || 0}%
              </span>
            </div>
          )}
          {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {isExternal && (
            <button
              className="w-full sm:w-auto bg-white border border-[#8B0D37] text-[#8B0D37] hover:bg-[#8B0D37] hover:text-white font-medium py-3 px-6 rounded-md transition duration-200"
              onClick={() => navigate(`/curso/${course.id}/contenido`)}
            >
              Ver progreso / Certificado
            </button>
          )}
          <button
            className="w-full sm:w-auto bg-[#8B0D37] hover:bg-[#6E0B2A] disabled:opacity-70 text-white font-medium py-3 px-6 rounded-md transition duration-200 flex items-center justify-center"
            onClick={handleClick}
            disabled={loading}
          >
            <span>{buttonLabel}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseEnrollCTA;
