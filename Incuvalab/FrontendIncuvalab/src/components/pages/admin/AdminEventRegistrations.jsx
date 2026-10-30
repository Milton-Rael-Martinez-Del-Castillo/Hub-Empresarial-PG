import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const formatFecha = (fecha) => {
  if (!fecha) return "—";
  const parsed = new Date(`${String(fecha).slice(0, 10)}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleDateString("es-ES");
};

const formatFechaHora = (valor) => {
  if (!valor) return "—";
  const parsed = new Date(valor);
  return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleString("es-ES");
};

export default function AdminEventRegistrations() {
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtroEvento, setFiltroEvento] = useState("TODOS");
  const [filtroRol, setFiltroRol] = useState("TODOS");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const fetchRegistros = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:8000/api/eventos/asistencias", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRegistros(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error al obtener registros a eventos:", err);
        setError(err.response?.data?.message || "No se pudieron cargar los registros");
      } finally {
        setLoading(false);
      }
    };

    fetchRegistros();
  }, []);

  const eventos = useMemo(() => {
    const mapa = new Map();
    registros.forEach((registro) => {
      if (!mapa.has(registro.evento_id)) {
        mapa.set(registro.evento_id, {
          id: registro.evento_id,
          titulo: registro.evento_titulo,
          fecha: registro.fecha_evento
        });
      }
    });
    return Array.from(mapa.values()).sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
  }, [registros]);

  const roles = useMemo(
    () => Array.from(new Set(registros.map((registro) => registro.rol).filter(Boolean))).sort(),
    [registros]
  );

  const filtrados = registros.filter((registro) => {
    if (filtroEvento !== "TODOS" && Number(filtroEvento) !== registro.evento_id) return false;
    if (filtroRol !== "TODOS" && filtroRol !== registro.rol) return false;
    if (busqueda.trim()) {
      const texto = busqueda.trim().toLowerCase();
      const nombre = registro.nombre_emprendedor || registro.nombre_institucion || "";
      if (
        !registro.email?.toLowerCase().includes(texto) &&
        !nombre.toLowerCase().includes(texto)
      ) {
        return false;
      }
    }
    return true;
  });

  const nombreParticipante = (registro) =>
    registro.nombre_emprendedor || registro.nombre_institucion || "—";

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#8B0D37]"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <h2 className="text-xl font-bold text-[#8B0D37]">Registros a Eventos</h2>
        <span className="text-sm text-gray-600">
          {filtrados.length} de {registros.length} registros
        </span>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Evento</label>
          <select
            value={filtroEvento}
            onChange={(e) => setFiltroEvento(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          >
            <option value="TODOS">Todos los eventos</option>
            {eventos.map((evento) => (
              <option key={evento.id} value={evento.id}>
                {evento.titulo} ({formatFecha(evento.fecha)})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
          <select
            value={filtroRol}
            onChange={(e) => setFiltroRol(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          >
            <option value="TODOS">Todos los roles</option>
            {roles.map((rol) => (
              <option key={rol} value={rol}>{rol}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Buscar participante</label>
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Correo o nombre..."
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          />
        </div>
      </div>

      {filtrados.length === 0 ? (
        <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
          {registros.length === 0
            ? "Aún no hay usuarios registrados a ningún evento."
            : "No hay registros que coincidan con los filtros seleccionados."}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead className="bg-[#8B0D37] text-white">
              <tr>
                <th className="py-3 px-4 text-left font-semibold text-sm">Evento</th>
                <th className="py-3 px-4 text-left font-semibold text-sm">Fecha del evento</th>
                <th className="py-3 px-4 text-left font-semibold text-sm">Participante</th>
                <th className="py-3 px-4 text-left font-semibold text-sm">Nombre</th>
                <th className="py-3 px-4 text-left font-semibold text-sm">Rol</th>
                <th className="py-3 px-4 text-left font-semibold text-sm">Registrado el</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtrados.map((registro) => (
                <tr key={registro.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 text-sm text-gray-900 font-medium">
                    {registro.evento_titulo}
                    {registro.lugar && (
                      <span className="block text-xs font-normal text-gray-500">{registro.lugar}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {formatFecha(registro.fecha_evento)}
                    {registro.hora && (
                      <span className="block text-xs text-gray-500">{String(registro.hora).slice(0, 5)}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{registro.email}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{nombreParticipante(registro)}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-pink-50 text-[#8B0D37]">
                      {registro.rol}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{formatFechaHora(registro.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
