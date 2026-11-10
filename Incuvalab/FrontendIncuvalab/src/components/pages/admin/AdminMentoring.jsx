// src/components/pages/admin/AdminMentoring.jsx
import React, { useState } from "react";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("es-ES");
};

const AdminMentoring = ({ selecciones, loading, error, handleDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedSeleccion, setSelectedSeleccion] = useState(null);

  const filteredSelecciones = (selecciones || []).filter((seleccion) => {
    const term = searchTerm.toLowerCase();
    return (
      (seleccion.usuario_email || "").toLowerCase().includes(term) ||
      (seleccion.mentor_nombre || "").toLowerCase().includes(term)
    );
  });

  const confirmDelete = (seleccion) => {
    setSelectedSeleccion(seleccion);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedSeleccion) {
      handleDelete(selectedSeleccion.id);
      setShowModal(false);
      setSelectedSeleccion(null);
    }
  };

  const handleCancelDelete = () => {
    setShowModal(false);
    setSelectedSeleccion(null);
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
        Selecciones de Mentores (Me interesa / No me interesa)
      </h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Buscar por usuario o mentor..."
          className="w-full p-2 border border-[#8B0D37] rounded focus:outline-none focus:ring-2 focus:ring-[#8B0D37]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-2 px-4 text-left">Fecha</th>
              <th className="py-2 px-4 text-left">Usuario</th>
              <th className="py-2 px-4 text-left">Mentor</th>
              <th className="py-2 px-4 text-left">Interés</th>
              <th className="py-2 px-4 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredSelecciones.length > 0 ? (
              filteredSelecciones.map((seleccion) => (
                <tr
                  key={seleccion.id}
                  className="border-b border-gray-200 hover:bg-gray-50 align-top"
                >
                  <td className="py-2 px-4">
                    {formatDate(seleccion.created_at)}
                  </td>
                  <td className="py-2 px-4">
                    {seleccion.usuario_email || "—"}
                  </td>
                  <td className="py-2 px-4">
                    {seleccion.mentor_nombre || `Mentor #${seleccion.mentor_id}`}
                  </td>
                  <td className="py-2 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        seleccion.me_interesa
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {seleccion.me_interesa
                        ? "Me interesa"
                        : "No me interesa"}
                    </span>
                  </td>
                  <td className="py-2 px-4">
                    <button
                      onClick={() => confirmDelete(seleccion)}
                      className="bg-[#880043] text-white px-4 py-2 rounded-lg font-medium cursor-pointer hover:opacity-90"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-4 text-center text-gray-500">
                  No se encontraron selecciones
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
              ¿Deseas eliminar la selección del mentor{" "}
              <strong>
                {selectedSeleccion?.mentor_nombre ||
                  `#${selectedSeleccion?.mentor_id}`}
              </strong>
              ? Esta acción no se puede deshacer.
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

export default AdminMentoring;
