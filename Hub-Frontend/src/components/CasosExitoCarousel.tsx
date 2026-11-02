import { useEffect, useState } from 'react';
import hubApi from '../api/hubApi';

type Caso = {
  id: number;
  titulo: string;
  descripcion: string;
  imagen_url: string | null;
};

type Props = {
  endpoint: string;
  titulo?: string;
};

const CASOS_POR_PAGINA = 3;

export default function CasosExitoCarousel({ endpoint, titulo = 'Casos de Éxito' }: Props) {
  const [casos, setCasos] = useState<Caso[]>([]);
  const [pagina, setPagina] = useState(0);

  const totalPaginas = Math.max(1, Math.ceil(casos.length / CASOS_POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas - 1);
  const casosPagina = casos.slice(
    paginaActual * CASOS_POR_PAGINA,
    paginaActual * CASOS_POR_PAGINA + CASOS_POR_PAGINA
  );

  useEffect(() => {
    let activo = true;
    hubApi
      .get(endpoint)
      .then((res) => {
        const data = res.data?.data;
        if (activo && Array.isArray(data)) setCasos(data);
      })
      .catch(() => {
        if (activo) setCasos([]);
      });
    return () => {
      activo = false;
    };
  }, [endpoint]);

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-black">{titulo}</h2>
        {totalPaginas > 1 && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPagina((p) => Math.max(0, p - 1))}
              disabled={paginaActual === 0}
              aria-label="Ver casos anteriores"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#880043] font-bold shadow-md hover:bg-[#880043] hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#880043]"
            >
              ←
            </button>
            <span className="text-sm font-bold text-black/70 whitespace-nowrap">
              {paginaActual + 1} / {totalPaginas}
            </span>
            <button
              type="button"
              onClick={() => setPagina((p) => Math.min(totalPaginas - 1, p + 1))}
              disabled={paginaActual === totalPaginas - 1}
              aria-label="Ver casos siguientes"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#880043] font-bold shadow-md hover:bg-[#880043] hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#880043]"
            >
              →
            </button>
          </div>
        )}
      </div>

      {casos.length === 0 ? (
        <p className="bg-white/70 rounded-2xl p-8 text-center text-black/60">
          Aún no hay casos de éxito registrados.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {casosPagina.map((c, i) => (
            <div key={c.id} className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
              <div className="w-full h-44 flex items-center justify-center bg-gray-200 overflow-hidden">
                {c.imagen_url ? (
                  <img
                    src={c.imagen_url}
                    alt={c.titulo}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400 font-medium">
                    Imagen Corporativa {paginaActual * CASOS_POR_PAGINA + i + 1}
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-black">{c.titulo}</h3>
                <p className="text-black leading-relaxed text-sm">{c.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPaginas > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: totalPaginas }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPagina(idx)}
              aria-label={`Ir al grupo ${idx + 1} de casos de éxito`}
              aria-current={paginaActual === idx}
              className={`h-2.5 rounded-full transition-all ${
                paginaActual === idx ? 'w-8 bg-[#880043]' : 'w-2.5 bg-white/70 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
