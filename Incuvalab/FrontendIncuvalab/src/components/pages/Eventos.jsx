import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const parseFecha = (fecha) => {
  if (!fecha) return null;
  // La API devuelve "YYYY-MM-DDT00:00:00.000Z"; cortar la hora evita
  // el desfase de un día que produce la zona horaria.
  const soloFecha = String(fecha).slice(0, 10);
  const parsed = new Date(`${soloFecha}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export default function Eventos() {
  const [eventos, setEventos] = useState({});
  const [meses, setMeses] = useState([]);
  const [mesActivo, setMesActivo] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [asistenciasRegistradas, setAsistenciasRegistradas] = useState(new Set());
  const [eventoConfirmado, setEventoConfirmado] = useState(null);
  const [accionModal, setAccionModal] = useState("registro");
  const [procesandoEvento, setProcesandoEvento] = useState(null);
  const [eventoACancelar, setEventoACancelar] = useState(null);
  const [errorAccion, setErrorAccion] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await axios.get('http://localhost:8000/api/verify-auth', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setIsAuthenticated(response.data.isAuthenticated);

          if (response.data.isAuthenticated) {
            const asistencias = await axios.get('http://localhost:8000/api/eventos/mis-asistencias', {
              headers: { Authorization: `Bearer ${token}` }
            });
            setAsistenciasRegistradas(new Set(asistencias.data));
          }
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Error al verificar autenticación:', error);
        setIsAuthenticated(false);
      }
    };

    const handleStorageChange = () => {
      checkAuth();
    };

    checkAuth();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/eventos");
        if (!response.ok) {
          throw new Error('Error al obtener los eventos');
        }
        const data = await response.json();

        // Solo se muestran eventos con fecha válida de hoy en adelante
        const ahora = new Date();
        const hoyISO = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;
        const eventosProximos = data.filter((evento) => {
          if (!evento.fecha_evento) return false;
          return String(evento.fecha_evento).slice(0, 10) >= hoyISO;
        });

        // Organizar los eventos por mes y año
        const eventosPorMes = {};
        const mesesUnicos = [];
        
        eventosProximos.forEach((evento, index) => {
          const fecha = parseFecha(evento.fecha_evento);
          const etiqueta = fecha
            ? `${fecha.toLocaleString('es-ES', { month: 'long' }).toUpperCase()} ${fecha.getFullYear()}`
            : 'SIN FECHA';
          
          if (!eventosPorMes[etiqueta]) {
            eventosPorMes[etiqueta] = [];
            mesesUnicos.push(etiqueta);
          }
          
          eventosPorMes[etiqueta].push({
            id: evento.id ?? `${etiqueta}-${index}`,
            titulo: evento.titulo,
            lugar: evento.lugar,
            hora: evento.hora,
            descripcion: evento.descripcion,
            fecha: evento.fecha_evento
          });
        });
        
        setEventos(eventosPorMes);
        setMeses(mesesUnicos);
        
        if (mesesUnicos.length > 0) {
          // Abrir por defecto el próximo mes con eventos futuros
          const hoy = new Date();
          hoy.setHours(0, 0, 0, 0);
          const proximoMes = mesesUnicos.find((mes) =>
            eventosPorMes[mes].some((evento) => {
              const fecha = parseFecha(evento.fecha);
              return fecha && fecha >= hoy;
            })
          );
          setMesActivo(proximoMes || mesesUnicos[mesesUnicos.length - 1]);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchEventos();
  }, []);

  const esEventoPasado = (evento) => {
    const fechaISO = evento.fecha ? String(evento.fecha).slice(0, 10) : "";
    if (!fechaISO) return true;
    const ahora = new Date();
    const hoyISO = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;
    return fechaISO < hoyISO;
  };

  const mostrarConfirmacion = (accion) => {
    setAccionModal(accion);
    setShowModal(true);
    setTimeout(() => setShowModal(false), 3000);
  };

  const handleToggleAsistencia = async (evento) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }

    if (procesandoEvento) return;
    setErrorAccion("");

    if (esEventoPasado(evento)) {
      setErrorAccion("No puedes registrarte ni modificar tu asistencia en un evento que ya pasó.");
      return;
    }

    if (asistenciasRegistradas.has(evento.id)) {
      setEventoACancelar(evento);
      return;
    }

    try {
      setProcesandoEvento(evento.id);
      const token = localStorage.getItem('token');

      await axios.post(
        `http://localhost:8000/api/eventos/${evento.id}/asistencia`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAsistenciasRegistradas((prev) => new Set(prev).add(evento.id));
      setEventoConfirmado(evento.titulo);
      mostrarConfirmacion("registro");
    } catch (err) {
      console.error('Error al registrar asistencia:', err);
      if (err.response?.status === 401) {
        setShowLoginModal(true);
      } else {
        setErrorAccion(err.response?.data?.message || "No se pudo registrar la asistencia.");
      }
    } finally {
      setProcesandoEvento(null);
    }
  };

  const confirmarCancelacion = async () => {
    if (!eventoACancelar) return;

    try {
      setProcesandoEvento(eventoACancelar.id);
      setErrorAccion("");
      const token = localStorage.getItem('token');

      await axios.delete(
        `http://localhost:8000/api/eventos/${eventoACancelar.id}/asistencia`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAsistenciasRegistradas((prev) => {
        const siguiente = new Set(prev);
        siguiente.delete(eventoACancelar.id);
        return siguiente;
      });
      setEventoConfirmado(eventoACancelar.titulo);
      setEventoACancelar(null);
      mostrarConfirmacion("cancelacion");
    } catch (err) {
      console.error('Error al cancelar asistencia:', err);
      if (err.response?.status === 401) {
        setEventoACancelar(null);
        setShowLoginModal(true);
      } else {
        setErrorAccion(err.response?.data?.message || "No se pudo cancelar la asistencia.");
        setEventoACancelar(null);
      }
    } finally {
      setProcesandoEvento(null);
    }
  };

  const handleNavigateToLogin = () => {
    navigate('/login');
    setShowLoginModal(false);
  };

  // Función para obtener los eventos con asistencia registrada por mes
  const getEventosAsistidosPorMes = (mes) => {
    return eventos[mes]?.filter(evento => asistenciasRegistradas.has(evento.id)) || [];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-5 flex justify-center items-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-cyan-500 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]">
            <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
              Cargando...
            </span>
          </div>
          <p className="mt-2">Cargando eventos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-5 flex justify-center items-center">
        <div className="text-center text-red-500">
          <p>Error al cargar los eventos: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5 flex flex-col lg:flex-row gap-6">
      {/* Columna de meses */}
      <div className="w-full lg:w-1/2 px-10">
        <h2 className="text-3xl font-bold text-center mb-8">CALENDARIO DE EVENTOS</h2>
        <div className="relative w-full max-w-3xl mx-auto">
          {/* Línea central */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-6 bg-cyan-500 rounded"></div>
          
          {/* Eventos alternados */}
          {meses.map((mes, index) => (
            <div
              key={mes}
              className={`w-full flex ${index % 2 === 0 ? "justify-start pr-8" : "justify-end pl-8"} mb-10 relative`}
            >
              <div
                className={`bg-gray-200 p-4 rounded-md w-52 cursor-pointer hover:bg-cyan-200 ${mesActivo === mes ? 'ring-2 ring-cyan-500' : ''} ${
                  getEventosAsistidosPorMes(mes).length > 0 ? 'border-l-4 border-green-500' : ''
                }`}
                onClick={() => setMesActivo(mes)}
              >
                <div className="font-bold text-sm mb-1">{mes}</div>
                <div className="text-xs">
                  {eventos[mes]?.slice(0, 3).map((evento, idx) => (
                    <div key={idx}>{evento.titulo}</div>
                  ))}
                </div>
                {getEventosAsistidosPorMes(mes).length > 0 && (
                  <div className="text-green-600 text-xs mt-1">
                    <p className="font-semibold">Asistencias registradas:</p>
                    {getEventosAsistidosPorMes(mes).map((evento, idx) => (
                      <p key={idx} className="truncate">✓ {evento.titulo}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Información de eventos */}
      <div className="w-full lg:w-2/3 bg-[#880043] shadow rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">INFORMACION DE LOS EVENTOS</h2>
        {errorAccion && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {errorAccion}
          </div>
        )}
        {meses.length === 0 ? (
          <div className="bg-white bg-opacity-10 border border-white border-dashed rounded-lg p-8 text-center text-white">
            No hay eventos próximos disponibles por el momento.
          </div>
        ) : mesActivo && (
          <>
            <h3 className="text-xl font-bold text-white mb-4">{mesActivo}</h3>
            <div className="space-y-6">
              {eventos[mesActivo]?.map((evento, idx) => (
                <div key={idx} style={{ backgroundColor: '#880043' }} className="text-white p-4 rounded-lg">
                  <h4 className="font-bold mb-1">{evento.titulo}</h4>
                  {parseFecha(evento.fecha) && <p><strong>Fecha:</strong> {parseFecha(evento.fecha).toLocaleDateString('es-ES')}</p>}
                  {evento.lugar && <p><strong>Lugar:</strong> {evento.lugar}</p>}
                  {evento.hora && <p><strong>Hora:</strong> {evento.hora}</p>}
                  <p>{evento.descripcion}</p>
                  <button 
                    className={`mt-3 px-4 py-2 text-white rounded flex items-center justify-center min-w-40 disabled:opacity-70 disabled:cursor-not-allowed ${
                      asistenciasRegistradas.has(evento.id) 
                        ? 'bg-red-600 hover:bg-red-700' 
                        : 'bg-cyan-500 hover:bg-cyan-600'
                    }`} 
                    onClick={() => handleToggleAsistencia(evento)}
                    disabled={Boolean(procesandoEvento)}
                  >
                    {procesandoEvento === evento.id ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Procesando...
                      </>
                    ) : asistenciasRegistradas.has(evento.id) ? (
                      'CANCELAR ASISTENCIA'
                    ) : (
                      'REGISTRAR ASISTENCIA'
                    )}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Modal de confirmación */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center max-w-sm w-full">
            <div className="mb-4">
              {accionModal === "cancelacion" ? (
                <svg className="mx-auto h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="mx-auto h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            {accionModal === "cancelacion" ? (
              <>
                <h2 className="text-2xl font-bold mb-2 text-red-700">Asistencia cancelada</h2>
                <p className="text-gray-700 mb-4">Has cancelado tu registro al evento:</p>
                <p className="font-semibold text-lg text-gray-900 mb-4">"{eventoConfirmado}"</p>
                <p className="text-gray-600">Puedes volver a registrarte mientras el evento no haya pasado.</p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-2 text-green-700">¡Asistencia registrada con éxito!</h2>
                <p className="text-gray-700 mb-4">Has confirmado tu asistencia al evento:</p>
                <p className="font-semibold text-lg text-gray-900 mb-4">"{eventoConfirmado}"</p>
                <p className="text-gray-600">Gracias por tu participación.</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Modal para confirmar la cancelación */}
      {eventoACancelar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full">
            <h3 className="text-xl font-bold mb-2 text-gray-900">¿Cancelar tu asistencia?</h3>
            <p className="text-gray-700 mb-4">
              Vas a desmarcar tu registro al evento <strong>"{eventoACancelar.titulo}"</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button
                onClick={() => setEventoACancelar(null)}
                className="px-4 py-2 rounded-lg font-medium bg-gray-200 text-gray-800 hover:bg-gray-300"
                disabled={Boolean(procesandoEvento)}
              >
                Mantener registro
              </button>
              <button
                onClick={confirmarCancelacion}
                className="px-4 py-2 rounded-lg font-medium bg-red-600 text-white hover:bg-red-700 disabled:opacity-70"
                disabled={Boolean(procesandoEvento)}
              >
                Sí, cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Login Requerido */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4">Inicio de sesión requerido</h3>
            <p className="mb-4">Debes iniciar sesión para registrar tu asistencia a los eventos.</p>
            <div className="flex flex-col space-y-3">
              <button
                onClick={handleNavigateToLogin}
                className="bg-[#880043] text-white px-4 py-2 rounded-lg font-medium"
              >
                Ir a Iniciar Sesión
              </button>
              <button
                onClick={() => setShowLoginModal(false)}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}