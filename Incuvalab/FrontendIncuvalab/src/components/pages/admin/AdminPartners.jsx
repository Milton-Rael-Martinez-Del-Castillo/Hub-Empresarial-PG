// src/components/pages/admin/AdminPartners.jsx
import React, { useState } from "react";

const AdminPartners = ({ proyectos, loading, error, handleDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedProyecto, setSelectedProyecto] = useState(null);

  const filteredProyectos = (proyectos || []).filter((proyecto) => {
    const term = searchTerm.toLowerCase();
    return (
      (proyecto.nombre_estudiante || "").toLowerCase().includes(term) ||
      (proyecto.nombre_proyecto || "").toLowerCase().includes(term) ||
      (proyecto.carrera || "").toLowerCase().includes(term) ||
      (proyecto.tipo_proyecto || "").toLowerCase().includes(term)
    );
  });

  const confirmDelete = (proyecto) => {
    setSelectedProyecto(proyecto);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedProyecto) {
      handleDelete(selectedProyecto.id);
      setShowModal(false);
      setSelectedProyecto(null);
    }
  };

  const handleCancelDelete = () => {
    setShowModal(false);
    setSelectedProyecto(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#8B0D37]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-[#8B0D37] mb-4">
        Registro de Proyectos (Partners)
      </h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Buscar por estudiante, proyecto, carrera o tipo..."
          className="w-full p-2 border border-[#8B0D37] rounded focus:outline-none focus:ring-2 focus:ring-[#8B0D37]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-2 px-4 text-left">Estudiante</th>
              <th className="py-2 px-4 text-left">Semestre</th>
              <th className="py-2 px-4 text-left">Carrera</th>
              <th className="py-2 px-4 text-left">Contacto</th>
              <th className="py-2 px-4 text-left">Proyecto</th>
              <th className="py-2 px-4 text-left">Descripción</th>
              <th className="py-2 px-4 text-left">Tipo</th>
              <th className="py-2 px-4 text-left">Requerimiento</th>
              <th className="py-2 px-4 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredProyectos.length > 0 ? (
              filteredProyectos.map((proyecto) => (
                <tr
                  key={proyecto.id}
                  className="border-b border-gray-200 hover:bg-gray-50 align-top"
                >
                  <td className="py-2 px-4">{proyecto.nombre_estudiante}</td>
                  <td className="py-2 px-4">{proyecto.semestre}</td>
                  <td className="py-2 px-4">{proyecto.carrera}</td>
                  <td className="py-2 px-4">{proyecto.contacto}</td>
                  <td className="py-2 px-4">{proyecto.nombre_proyecto}</td>
                  <td
                    className="py-2 px-4 max-w-xs truncate"
                    title={proyecto.descripcion_proyecto}
                  >
                    {proyecto.descripcion_proyecto}
                  </td>
                  <td className="py-2 px-4">{proyecto.tipo_proyecto}</td>
                  <td
                    className="py-2 px-4 max-w-xs truncate"
                    title={proyecto.requerimiento}
                  >
                    {proyecto.requerimiento}
                  </td>
                  <td className="py-2 px-4">
                    <button
                      onClick={() => confirmDelete(proyecto)}
                      className="bg-[#880043] text-white px-4 py-2 rounded-lg font-medium cursor-pointer hover:opacity-90"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="py-4 text-center text-gray-500">
                  No se encontraron proyectos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              ¿Estás seguro?
            </h3>
            <p className="mb-6">
              ¿Deseas eliminar el proyecto{" "}
              <strong>{selectedProyecto?.nombre_proyecto}</strong> de{" "}
              <strong>{selectedProyecto?.nombre_estudiante}</strong>? Esta acción
              no se puede deshacer.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={handleCancelDelete}
                className="bg-[#66B5CB] text-white px-4 py-2 rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className="bg-[#880043] text-white px-4 py-2 rounded-lg"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPartners;
