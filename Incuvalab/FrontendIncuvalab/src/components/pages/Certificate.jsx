import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCertificate } from "../../services/api";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const Certificate = () => {
  const { codigo } = useParams();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCertificate(codigo)
      .then((data) => setCertificate(data))
      .catch(() => setError("Certificado no encontrado o código inválido."))
      .finally(() => setLoading(false));
  }, [codigo]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center text-slate-600">
        Verificando certificado...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <Link to="/servicios/moocs" className="text-[#8B0D37] hover:underline">
          Volver a cursos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white border-[10px] border-double border-[#8B0D37] rounded-lg p-10 text-center shadow-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-[#8B0D37] font-semibold">
          Incuvalab
        </p>
        <h1 className="text-3xl font-bold text-slate-900 mt-2">
          Certificado de finalización
        </h1>
        <p className="text-slate-600 mt-6">Se certifica que</p>
        <p className="text-2xl font-semibold text-[#8B0D37] mt-2">
          {certificate.usuario_email || "Estudiante"}
        </p>
        <p className="text-slate-600 mt-4">
          completó satisfactoriamente el curso
        </p>
        <p className="text-xl font-semibold text-slate-900 mt-2">
          {certificate.title}
        </p>
        {certificate.provider && (
          <p className="text-sm text-slate-500 mt-1">
            impartido por {certificate.provider}
          </p>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-10 text-sm text-slate-600">
          <span>Fecha de emisión: {formatDate(certificate.issued_at)}</span>
          <span>
            Código de verificación:{" "}
            <strong className="text-slate-900">{certificate.codigo}</strong>
          </span>
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-6 print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-[#8B0D37] hover:bg-[#6E0B2A] text-white px-5 py-2 rounded-lg font-medium"
        >
          Imprimir / Guardar PDF
        </button>
        <Link
          to="/mis-inscripciones"
          className="border border-[#8B0D37] text-[#8B0D37] hover:bg-[#F8E6ED] px-5 py-2 rounded-lg font-medium"
        >
          Mis inscripciones
        </Link>
      </div>
    </div>
  );
};

export default Certificate;
