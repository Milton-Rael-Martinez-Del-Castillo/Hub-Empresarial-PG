import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchMyEnrollments } from "../../../services/api";

const MyEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Debes iniciar sesión para ver tus inscripciones.");
      setLoading(false);
      return;
    }

    fetchMyEnrollments(token)
      .then((data) => setEnrollments(Array.isArray(data) ? data : []))
      .catch(() => setError("No se pudieron cargar tus inscripciones."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center text-slate-600">
        Cargando tus inscripciones...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#8B0D37]">Mis inscripciones</h1>
        <Link
          to="/servicios/moocs"
          className="text-sm font-medium text-[#8B0D37] hover:underline"
        >
          Explorar más cursos
        </Link>
      </div>

      {enrollments.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center text-slate-600">
          Aún no te has inscrito en ningún curso.{" "}
          <Link
            to="/servicios/moocs"
            className="text-[#8B0D37] font-medium hover:underline"
          >
            Ver cursos disponibles
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrollments.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow overflow-hidden flex flex-col"
            >
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="h-40 w-full object-cover"
                />
              )}
              <div className="p-5 flex flex-col flex-1">
                <h2 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-500 mb-3">{item.provider}</p>

                <div className="mt-auto">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Progreso</span>
                    <span className="font-medium text-[#8B0D37]">
                      {item.progreso || 0}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded">
                    <div
                      className="h-2 bg-[#8B0D37] rounded"
                      style={{ width: `${item.progreso || 0}%` }}
                    />
                  </div>
                  <span
                    className={`inline-block mt-3 text-xs px-2 py-1 rounded-full font-medium ${
                      item.estado === "completado"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {item.estado === "completado" ? "Completado" : "En progreso"}
                  </span>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <button
                      onClick={() =>
                        navigate(`/curso/${item.course_id}/contenido`)
                      }
                      className="bg-[#8B0D37] hover:bg-[#6E0B2A] text-white px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      {item.estado === "completado" ? "Repasar curso" : "Continuar"}
                    </button>
                    {item.certificado_codigo && (
                      <Link
                        to={`/certificados/${item.certificado_codigo}`}
                        className="border border-[#8B0D37] text-[#8B0D37] hover:bg-[#F8E6ED] px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        Ver certificado
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEnrollments;
