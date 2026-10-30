import { useState, useEffect } from "react";
import axios from "axios";
import dayjs from "dayjs";
import "dayjs/locale/es";

dayjs.locale("es");

const parseFecha = (fecha) => {
  if (!fecha) return null;
  // La API devuelve "YYYY-MM-DDT00:00:00.000Z"; cortar la hora evita
  // el desfase de un día que produce la zona horaria al interpretarlo.
  const soloFecha = String(fecha).slice(0, 10);
  const parsed = dayjs(soloFecha);
  return parsed.isValid() ? parsed : null;
};

const formInicial = {
  titulo: "",
  descripcion: "",
  fecha_evento: "",
  hora: "",
  lugar: ""
};

export default function AdminEvents() {
  const [eventos, setEventos] = useState([]);
  const [formData, setFormData] = useState(formInicial);
  const [modoEditar, setModoEditar] = useState(false);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
  const [confirmarEliminar, setConfirmarEliminar] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMensaje, setModalMensaje] = useState("");
  const [modalError, setModalError] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [filtroAnio, setFiltroAnio] = useState("TODOS");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setMinDate(dayjs().startOf("day").format("YYYY-MM-DD"));
    obtenerEventos();
  }, []);

  const mostrarModal = (mensaje, esError = false) => {
    setModalMensaje(mensaje);
    setModalError(esError);
    setShowModal(true);
    setTimeout(() => setShowModal(false), esError ? 3500 : 2000);
  };

  const obtenerEventos = async () => {
    setCargando(true);
    try {
      const res = await axios.get("http://localhost:8000/api/eventos");
      setEventos(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error al obtener eventos:", error);
      mostrarModal("Error al cargar eventos", true);
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const seleccionarEvento = (evento) => {
    const fecha = parseFecha(evento.fecha_evento);
    setFormData({
      titulo: evento.titulo || "",
      descripcion: evento.descripcion || "",
      fecha_evento: fecha ? fecha.format("YYYY-MM-DD") : "",
      hora: evento.hora ? String(evento.hora).slice(0, 5) : "",
      lugar: evento.lugar || ""
    });
    setEventoSeleccionado(evento);
    setModoEditar(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setFormData(formInicial);
    setEventoSeleccionado(null);
    setModoEditar(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.titulo || !formData.fecha_evento || !formData.lugar) {
      mostrarModal("Faltan campos requeridos: título, fecha y lugar son obligatorios", true);
      return;
    }

    const fechaSeleccionada = dayjs(formData.fecha_evento);

    if (!fechaSeleccionada.isValid()) {
      mostrarModal("La fecha seleccionada no es válida", true);
      return;
    }

    // Solo se restringe el pasado al crear eventos nuevos; al editar
    // se deben poder corregir eventos ya existentes.
    if (!modoEditar && fechaSeleccionada.isBefore(dayjs().startOf("day"))) {
      mostrarModal("No puedes agendar eventos en fechas pasadas", true);
      return;
    }

    try {
      const datosEnviar = {
        ...formData,
        administrador_id: "1"
      };

      if (modoEditar && eventoSeleccionado) {
        await axios.put(
          `http://localhost:8000/api/eventos/${eventoSeleccionado.id}`,
          datosEnviar
        );
        mostrarModal("¡Evento actualizado!");
      } else {
        await axios.post("http://localhost:8000/api/eventos", datosEnviar);
        mostrarModal("¡Evento guardado!");
      }

      resetForm();
      obtenerEventos();
    } catch (error) {
      console.error("Error al guardar/actualizar evento", error);
      const mensajeError = error.response?.data?.message ||
        error.response?.data?.error ||
        "Error al procesar la solicitud";
      mostrarModal(mensajeError, true);
    }
  };

  const eliminarEvento = async () => {
    if (!eventoSeleccionado) return;

    try {
      await axios.delete(`http://localhost:8000/api/eventos/${eventoSeleccionado.id}`);
      mostrarModal("¡Evento eliminado correctamente!");
      resetForm();
      obtenerEventos();
    } catch (error) {
      console.error("Error al eliminar evento:", error);
      mostrarModal("Error al eliminar el evento", true);
    } finally {
      setConfirmarEliminar(false);
    }
  };

  const anios = Array.from(
    new Set(
      eventos
        .map((evento) => parseFecha(evento.fecha_evento)?.year())
        .filter(Boolean)
    )
  ).sort((a, b) => b - a);

  const eventosFiltrados = eventos
    .filter((evento) => {
      if (filtroAnio === "TODOS") return true;
      return parseFecha(evento.fecha_evento)?.year() === Number(filtroAnio);
    })
    .sort((a, b) => {
      const fechaA = parseFecha(a.fecha_evento)?.valueOf() || 0;
      const fechaB = parseFecha(b.fecha_evento)?.valueOf() || 0;
      if (fechaA !== fechaB) return fechaB - fechaA;
      return String(b.hora || "").localeCompare(String(a.hora || ""));
    });

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full lg:w-3/5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h2 className="text-2xl font-bold text-[#8B0D37]">Eventos registrados</h2>
          <div className="flex items-center gap-2">
            <label htmlFor="filtro-anio" className="text-sm text-gray-600">Año:</label>
            <select
              id="filtro-anio"
              value={filtroAnio}
              onChange={(e) => setFiltroAnio(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 text-sm"
            >
              <option value="TODOS">Todos</option>
              {anios.map((anio) => (
                <option key={anio} value={anio}>{anio}</option>
              ))}
            </select>
          </div>
        </div>

        {cargando ? (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#8B0D37]"></div>
          </div>
        ) : eventosFiltrados.length === 0 ? (
          <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
            No hay eventos registrados{filtroAnio !== "TODOS" ? ` para el año ${filtroAnio}` : ""}.
          </div>
        ) : (
          <div className="space-y-3">
            {eventosFiltrados.map((evento) => {
              const fecha = parseFecha(evento.fecha_evento);
              const seleccionado = eventoSeleccionado?.id === evento.id;
              return (
                <div
                  key={evento.id}
                  className={`bg-white border rounded-lg p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 transition-colors ${
                    seleccionado ? "border-cyan-500 ring-2 ring-cyan-200" : "border-gray-200"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-bold text-gray-800">{evento.titulo}</span>
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#8B0D37] bg-pink-50 px-2 py-0.5 rounded">
                        {fecha ? fecha.format("DD MMM YYYY") : "Sin fecha"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {evento.hora ? `${String(evento.hora).slice(0, 5)} · ` : ""}
                      {evento.lugar || "Lugar no definido"}
                    </p>
                    {evento.descripcion && (
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{evento.descripcion}</p>
                    )}
                  </div>
                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => seleccionarEvento(evento)}
                      className="px-3 py-1.5 text-sm rounded bg-cyan-500 text-white hover:bg-cyan-600 transition-colors"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEventoSeleccionado(evento);
                        setConfirmarEliminar(true);
                      }}
                      className="px-3 py-1.5 text-sm rounded bg-[#c64376] text-white hover:bg-[#4d0025] transition-colors"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="w-full lg:w-2/5 bg-[#880043] shadow rounded-lg p-6 self-start">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">
          {modoEditar ? "EDITAR EVENTO" : "AGREGAR NUEVO EVENTO"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-white">
          <div>
            <label className="block mb-1">Nombre del Evento</label>
            <input
              type="text"
              name="titulo"
              placeholder="Nombre del evento"
              value={formData.titulo}
              onChange={handleChange}
              required
              className="w-full p-2 rounded text-black"
            />
          </div>

          <div>
            <label className="block mb-1">Descripción</label>
            <textarea
              name="descripcion"
              placeholder="Descripción"
              value={formData.descripcion}
              onChange={handleChange}
              className="w-full p-2 rounded text-black"
              rows="3"
            />
          </div>

          <div>
            <label className="block mb-1">Fecha</label>
            <input
              type="date"
              name="fecha_evento"
              value={formData.fecha_evento}
              onChange={handleChange}
              required
              min={modoEditar ? undefined : minDate}
              className="w-full p-2 rounded text-black"
            />
            <p className="text-xs text-cyan-200 mt-1">
              {modoEditar
                ? "Puedes corregir la fecha del evento."
                : `Solo se permiten fechas futuras (a partir de ${dayjs(minDate).format("DD/MM/YYYY")})`}
            </p>
          </div>

          <div>
            <label className="block mb-1">Hora</label>
            <input
              type="time"
              name="hora"
              value={formData.hora}
              onChange={handleChange}
              className="w-full p-2 rounded text-black"
            />
          </div>

          <div>
            <label className="block mb-1">Lugar</label>
            <input
              type="text"
              name="lugar"
              placeholder="Lugar"
              value={formData.lugar}
              onChange={handleChange}
              className="w-full p-2 rounded text-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 text-white py-2 rounded hover:bg-cyan-600 transition-colors"
          >
            {modoEditar ? "Actualizar Evento" : "Guardar Evento"}
          </button>

          {modoEditar && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full bg-gray-300 text-gray-800 py-2 rounded hover:bg-gray-400 transition-colors"
            >
              Cancelar edición
            </button>
          )}
        </form>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm">
            <h2 className={`text-xl font-bold mb-2 ${modalError ? "text-red-700" : "text-green-700"}`}>
              {modalMensaje}
            </h2>
            <p className="text-gray-700">
              {modalError ? "Revisa los datos e intenta nuevamente." : "La operación se completó correctamente."}
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {confirmarEliminar && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm">
            <h2 className="text-xl font-bold mb-2 text-[#880043]">¿Eliminar evento?</h2>
            <p className="text-gray-700 mb-4">
              ¿Estás seguro de que deseas eliminar el evento
              {eventoSeleccionado?.titulo ? ` "${eventoSeleccionado.titulo}"` : ""}?
              Esta acción no se puede deshacer.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setConfirmarEliminar(false)}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                onClick={eliminarEvento}
                className="px-4 py-2 bg-[#880043] text-white rounded hover:bg-[#6a0034] focus:bg-[#6a0034] focus:outline-none focus:ring-2 focus:ring-[#880043] focus:ring-opacity-50 transition-colors"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
